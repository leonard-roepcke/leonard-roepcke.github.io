import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE_URL = 'https://leonard-roepcke.github.io/';
const PROJECTS = {
  'style-library': { path: 'website-style-library/', schemes: ['light', 'dark'] },
  phdl: { path: 'phdl/', schemes: ['light', 'dark'] },
  moonlander: { path: 'moonlander-layout-editor/', schemes: ['light', 'dark'] },
  iona: { path: 'iona/', schemes: ['light', 'dark'] },
  entscheidungsbaum: { path: 'entscheidungsbaum-scrum/', schemes: ['light', 'dark'] },
};
const VIEWPORT = { width: 1200, height: 750 };
const IMG_DIR = new URL('../img/', import.meta.url).pathname;
const BROWSER = process.env.CHROMIUM_PATH ?? '/usr/bin/chromium';

function selectedProjects(args) {
  if (args.length === 0) return Object.keys(PROJECTS);
  const unknown = args.filter(name => !(name in PROJECTS));
  if (unknown.length > 0) throw new Error(`Unknown project(s): ${unknown.join(', ')}. Known: ${Object.keys(PROJECTS).join(', ')}`);
  return args;
}

async function capture(browser, url, scheme, pngPath) {
  const page = await browser.newPage({ viewport: VIEWPORT, colorScheme: scheme });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: pngPath });
  await page.close();
}

const names = selectedProjects(process.argv.slice(2));
const workDir = mkdtempSync(join(tmpdir(), 'screenshots-'));
const browser = await chromium.launch({ executablePath: BROWSER });
try {
  for (const name of names) {
    const { path, schemes } = PROJECTS[name];
    for (const scheme of schemes) {
      const pngPath = join(workDir, `${name}-${scheme}.png`);
      const webpPath = join(IMG_DIR, `${name}-${scheme}.webp`);
      await capture(browser, BASE_URL + path, scheme, pngPath);
      execFileSync('magick', [pngPath, '-quality', '82', webpPath]);
      console.log(`img/${name}-${scheme}.webp`);
    }
  }
} finally {
  await browser.close();
  rmSync(workDir, { recursive: true, force: true });
}
