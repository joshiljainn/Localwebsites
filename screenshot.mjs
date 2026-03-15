#!/usr/bin/env node

/**
 * Screenshot tool using Playwright
 * Usage:
 *   node screenshot.mjs http://localhost:3000 [label]
 *   node screenshot.mjs http://localhost:3000/phoenix-solar-pros/ solar-prospect
 *
 * Saves to: ./temporary screenshots/screenshot-N.png
 */

import { chromium } from 'playwright';
import fs from 'fs/promises';
import path from 'path';

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';

const SCREENSHOTS_DIR = './temporary screenshots';

async function getNextScreenshotNumber() {
    try {
        const files = await fs.readdir(SCREENSHOTS_DIR);
        const numbers = files
            .filter(f => f.startsWith('screenshot-') && f.endsWith('.png'))
            .map(f => {
                const match = f.match(/screenshot-(\d+)/);
                return match ? parseInt(match[1]) : 0;
            });
        return numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
    } catch {
        return 1;
    }
}

async function takeScreenshot() {
    console.log(`📸 Taking screenshot of ${url}`);

    const browser = await chromium.launch();
    const context = await browser.newContext({
        viewport: { width: 1280, height: 800 }
    });
    const page = await context.newPage();

    try {
        await page.goto(url, { waitUntil: 'networkidle' });

        // Wait for fonts to load
        await page.waitForTimeout(2000);

        const number = await getNextScreenshotNumber();
        const filename = label ? `screenshot-${number}-${label}.png` : `screenshot-${number}.png`;
        const filepath = path.join(SCREENSHOTS_DIR, filename);

        await page.screenshot({
            path: filepath,
            fullPage: true
        });

        console.log(`✓ Screenshot saved: ${filepath}`);
    } catch (error) {
        console.error('❌ Screenshot failed:', error.message);
        process.exit(1);
    } finally {
        await browser.close();
    }
}

takeScreenshot();
