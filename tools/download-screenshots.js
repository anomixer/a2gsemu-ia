#!/usr/bin/env node
'use strict';

/**
 * Download every remote game screenshot referenced by games.js into
 * ./screenshots/ and rewrite the successful entries to local /screenshots/... paths.
 *
 * Usage:
 *   node tools/download-screenshots.js            # download missing files + update games.js
 *   node tools/download-screenshots.js --dry-run  # show the planned file names, no network / no writes
 *   node tools/download-screenshots.js --force    # re-download even if a local file already exists
 */

const fs = require('node:fs');
const fsp = fs.promises;
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const GAMES_FILE = path.join(ROOT, 'games.js');
const SHOTS_DIR = path.join(ROOT, 'screenshots');
const PUBLIC_PREFIX = '/screenshots/';
const CONCURRENCY = 6;
const RETRIES = 3;
const TIMEOUT_MS = 30000;
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.ico', '.avif'];

const args = new Set(process.argv.slice(2));
const FORCE = args.has('--force');
const DRY_RUN = args.has('--dry-run');

function loadGames(source) {
    const sandbox = {};
    new Function('window', source)(sandbox);
    if (!Array.isArray(sandbox.games)) throw new Error('games.js does not set window.games');
    return sandbox.games;
}

/** Resolve a games.js screenshot field to the direct remote URL, or null when already local. */
function resolveRemoteUrl(game) {
    const shot = game.screenshot;
    if (typeof shot !== 'string' || !shot.trim()) return null;
    if (shot.startsWith('/proxy/url/')) {
        try {
            return decodeURIComponent(shot.slice('/proxy/url/'.length));
        } catch (e) {
            return null;
        }
    }
    const proxyGame = /^\/proxy\/game\/([^/]+)\/(.+)$/.exec(shot);
    if (proxyGame) {
        return `https://archive.org/download/${encodeURIComponent(proxyGame[1])}/${encodeURIComponent(decodeURIComponent(proxyGame[2]))}`;
    }
    if (/^https?:\/\//i.test(shot)) return shot;
    if (shot.startsWith('/')) return null; // any other root-relative asset is already local
    // Legacy archive.org form: game id is the Archive.org item, screenshot is a bare file name.
    return `https://archive.org/download/${encodeURIComponent(game.id)}/${encodeURIComponent(shot)}`;
}

function slugFor(game) {
    let base = String(game.id || '');
    if (/^https?:\/\//i.test(base)) {
        try {
            const url = new URL(base);
            const parts = url.pathname.split('/').filter(Boolean);
            let last = parts.length ? parts[parts.length - 1] : url.hostname;
            // .../athanor/index.html -> athanor, not "index"
            if (/^index(\.html?|\.php|\.aspx?)?$/i.test(last) && parts.length > 1) {
                last = parts[parts.length - 2];
            }
            last = last.replace(/\.(html?|php|aspx?)$/i, '');
            base = last || url.hostname;
        } catch (e) {
            /* keep the raw id */
        }
    }
    base = base
        .replace(/[^A-Za-z0-9_.-]+/g, '_')
        .replace(/^[_.-]+|[_.-]+$/g, '')
        .toLowerCase();
    return base || 'screenshot';
}

function detectImageExtension(buffer, contentType) {
    const head = buffer.subarray(0, 32);
    const ascii = (start, len) => head.subarray(start, start + len).toString('latin1');
    if (buffer.length >= 8 && head[0] === 0x89 && ascii(1, 3) === 'PNG' && head[4] === 0x0d && head[5] === 0x0a && head[6] === 0x1a && head[7] === 0x0a) return '.png';
    if (buffer.length >= 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return '.jpg';
    if (ascii(0, 6) === 'GIF87a' || ascii(0, 6) === 'GIF89a') return '.gif';
    if (buffer.length >= 12 && ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') return '.webp';
    if (buffer.length >= 2 && ascii(0, 2) === 'BM') return '.bmp';
    if (buffer.length >= 4 && head[0] === 0x00 && head[1] === 0x00 && head[2] === 0x01 && head[3] === 0x00) return '.ico';
    if (buffer.length >= 12 && ascii(4, 4) === 'ftyp' && ['avif', 'avis', 'mif1', 'msf1'].includes(ascii(8, 4))) return '.avif';
    const type = String(contentType || '').split(';')[0].trim().toLowerCase();
    throw new Error(`not an image (HTTP 200, content-type: ${type || 'unknown'})`);
}

async function fetchImage(url) {
    const parsed = new URL(url);
    const baseHeaders = {
        'User-Agent': USER_AGENT,
        'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9'
    };
    let useReferer = false;
    let lastError;

    async function request(extraHeaders) {
        const response = await fetch(url, {
            redirect: 'follow',
            headers: { ...baseHeaders, ...extraHeaders },
            signal: AbortSignal.timeout(TIMEOUT_MS)
        });
        if (!response.ok) {
            const error = new Error(`HTTP ${response.status}${response.statusText ? ' ' + response.statusText : ''}`);
            error.status = response.status;
            throw error;
        }
        const buffer = Buffer.from(await response.arrayBuffer());
        if (!buffer.length) throw new Error('empty response');
        const extension = detectImageExtension(buffer, response.headers.get('content-type'));
        return { buffer, extension };
    }

    for (let attempt = 1; attempt <= RETRIES; attempt++) {
        try {
            return await request(useReferer ? { Referer: parsed.origin + '/' } : {});
        } catch (error) {
            lastError = error;
            // Hotlink protection often rejects a missing/foreign Referer; retry once from the same origin.
            if (!useReferer && [401, 403, 406].includes(error.status)) {
                useReferer = true;
                continue;
            }
            const transient = !error.status || error.status === 429 || error.status >= 500;
            if (!transient) break;
            if (attempt < RETRIES) await new Promise(resolve => setTimeout(resolve, 800 * attempt));
        }
    }
    throw lastError;
}

async function writeAtomic(targetFile, buffer) {
    const tempFile = `${targetFile}.part`;
    await fsp.writeFile(tempFile, buffer);
    await fsp.rename(tempFile, targetFile);
}

function buildExistingMap(dirEntries) {
    const map = new Map();
    for (const entry of dirEntries) {
        if (!entry.isFile()) continue;
        const extension = path.extname(entry.name).toLowerCase();
        if (!IMAGE_EXTS.includes(extension)) continue;
        const stem = entry.name.slice(0, -extension.length).toLowerCase();
        if (!map.has(stem)) map.set(stem, entry.name);
    }
    return map;
}

function planTargets(games, existingFiles) {
    const usedStems = new Set();
    // Reserve the names of screenshots that are already local.
    for (const game of games) {
        if (typeof game.screenshot === 'string' && game.screenshot.startsWith(PUBLIC_PREFIX)) {
            const name = path.posix.basename(game.screenshot);
            const extension = path.posix.extname(name).toLowerCase();
            usedStems.add(name.slice(0, name.length - extension.length).toLowerCase());
        }
    }

    return games.map((game, index) => {
        const remoteUrl = resolveRemoteUrl(game);
        if (!remoteUrl) return { index, game, local: true };
        const slug = slugFor(game);
        let stem = slug;
        for (let n = 2; usedStems.has(stem); n++) stem = `${slug}_${n}`;
        usedStems.add(stem);
        return { index, game, remoteUrl, stem };
    });
}

function rewriteGamesSource(source, games, newScreenshots) {
    const fieldPattern = /"screenshot"\s*:\s*"((?:[^"\\]|\\.)*)"/g;
    let cursor = 0;
    let gameIndex = 0;
    let output = '';

    for (const match of source.matchAll(fieldPattern)) {
        if (gameIndex >= games.length) break;
        const parsed = JSON.parse(`{${match[0]}}`);
        if (parsed.screenshot !== games[gameIndex].screenshot) {
            throw new Error(`games.js screenshot mismatch at game #${gameIndex} (${games[gameIndex].id})`);
        }
        output += source.slice(cursor, match.index);
        const replacement = newScreenshots[gameIndex];
        output += replacement ? `"screenshot": ${JSON.stringify(replacement)}` : match[0];
        cursor = match.index + match[0].length;
        gameIndex++;
    }
    if (gameIndex !== games.length) {
        throw new Error(`expected ${games.length} screenshot fields in games.js, found ${gameIndex}`);
    }
    output += source.slice(cursor);
    return output;
}

async function main() {
    const source = await fsp.readFile(GAMES_FILE, 'utf8');
    const games = loadGames(source);
    await fsp.mkdir(SHOTS_DIR, { recursive: true });
    const dirEntries = await fsp.readdir(SHOTS_DIR, { withFileTypes: true });
    const existingFiles = buildExistingMap(dirEntries);
    const planned = planTargets(games, existingFiles);
    const remoteItems = planned.filter(item => !item.local);

    if (DRY_RUN) {
        for (const item of remoteItems) {
            console.log(`${item.game.id} -> ${PUBLIC_PREFIX}${item.stem}.[ext]`);
        }
        console.log(`\n${games.length} games: ${planned.length - remoteItems.length} already local, ${remoteItems.length} remote to download.`);
        return;
    }

    const newScreenshots = new Array(games.length).fill(null);
    const stats = { downloaded: 0, reused: 0, failed: 0 };
    const failures = [];
    let nextIndex = 0;

    async function worker() {
        while (true) {
            const current = nextIndex++;
            if (current >= remoteItems.length) return;
            const item = remoteItems[current];
            const label = `[${current + 1}/${remoteItems.length}] ${item.game.id}`;
            try {
                const existingName = FORCE ? null : existingFiles.get(item.stem);
                if (existingName) {
                    newScreenshots[item.index] = `${PUBLIC_PREFIX}${existingName}`;
                    stats.reused++;
                    console.log(`= ${label} -> ${existingName} (exists)`);
                    continue;
                }
                const { buffer, extension } = await fetchImage(item.remoteUrl);
                const fileName = `${item.stem}${extension}`;
                await writeAtomic(path.join(SHOTS_DIR, fileName), buffer);
                newScreenshots[item.index] = `${PUBLIC_PREFIX}${fileName}`;
                stats.downloaded++;
                console.log(`✓ ${label} -> ${fileName} (${(buffer.length / 1024).toFixed(1)} KB)`);
            } catch (error) {
                stats.failed++;
                failures.push({ id: item.game.id, url: item.remoteUrl, reason: error.message });
                console.error(`✗ ${label} FAILED: ${error.message}`);
            }
        }
    }

    const workerCount = Math.min(CONCURRENCY, remoteItems.length);
    await Promise.all(Array.from({ length: workerCount }, () => worker()));

    const updatedSource = rewriteGamesSource(source, games, newScreenshots);
    if (updatedSource !== source) {
        const tempFile = `${GAMES_FILE}.tmp`;
        await fsp.writeFile(tempFile, updatedSource, 'utf8');
        await fsp.rename(tempFile, GAMES_FILE);
    }

    console.log('\nSummary:');
    console.log(`  downloaded: ${stats.downloaded}`);
    console.log(`  reused:     ${stats.reused}`);
    console.log(`  failed:     ${stats.failed}`);
    console.log(`  local:      ${planned.length - remoteItems.length}`);
    if (failures.length) {
        console.log('\nFailed screenshots (left unchanged in games.js):');
        for (const failure of failures) {
            console.log(`  - ${failure.id} | ${failure.url} | ${failure.reason}`);
        }
        process.exitCode = 1;
    }
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
