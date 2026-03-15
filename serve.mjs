#!/usr/bin/env node

/**
 * Simple local server for testing generated sites
 * Usage: node serve.mjs
 * Serves at http://localhost:3000
 */

import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
    // Serve from websites folder by default (Vercel structure)
    let filePath = path.join(__dirname, 'websites', req.url === '/' ? 'index.html' : req.url);

    // If URL doesn't have extension and is not a file, try index.html
    const ext = path.extname(filePath);
    if (!ext) {
        filePath = path.join(filePath, 'index.html');
    }

    try {
        const content = await fs.readFile(filePath);
        const contentType = MIME_TYPES[path.extname(filePath)] || 'application/octet-stream';

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
    } catch (e) {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end(`
            <!DOCTYPE html>
            <html>
            <head><title>404</title></head>
            <body style="font-family: system-ui; padding: 40px; text-align: center;">
                <h1>404 - Not Found</h1>
                <p>${req.url}</p>
                <p><a href="/">Go to index</a></p>
            </body>
            </html>
        `);
    }
});

server.listen(PORT, () => {
    console.log(`🌐 Server running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop');
});
