import { chromium } from "playwright";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORE_MEDIA =
  process.env.PARITY_MEDIA_DIR ??
  "/cursor/stores/bc-8151cb9b-c3d5-4dcc-adc9-244d0041e27c/media";

const VIEWPORT = { width: 1280, height: 800 };
const NAV_CROP = { x: 0, y: 0, width: 72, height: 800 };
const LOCAL_URL = process.env.PARITY_LOCAL_URL ?? "http://127.0.0.1:3847/cregis-earn";
const REF_URL =
  process.env.PARITY_REF_URL ?? "https://eds-ued.github.io/work-cregis-desktop/";

async function captureNav(page, url, outfile) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 90_000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: outfile, clip: NAV_CROP });
}

async function main() {
  await mkdir(STORE_MEDIA, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const refNav = path.join(STORE_MEDIA, "navbar-ref-crop.png");
  const localNav = path.join(STORE_MEDIA, "navbar-local-crop.png");
  const sideBySide = path.join(STORE_MEDIA, "cregis-earn-navbar-parity.png");

  await captureNav(page, REF_URL, refNav);
  await captureNav(page, LOCAL_URL, localNav);

  const refB64 = (await readFile(refNav)).toString("base64");
  const localB64 = (await readFile(localNav)).toString("base64");

  const comparePage = await context.newPage();
  await comparePage.setViewportSize({ width: 144, height: 800 });
  await comparePage.setContent(`
    <style>
      * { margin: 0; box-sizing: border-box; }
      body { display: flex; background: #111; }
      figure { display: flex; flex-direction: column; }
      figcaption { color: #eee; font-size: 9px; padding: 4px; background: #222; writing-mode: vertical-rl; }
      img { width: 72px; height: 800px; display: block; }
    </style>
    <figure><img src="data:image/png;base64,${refB64}" title="reference" /></figure>
    <figure><img src="data:image/png;base64,${localB64}" title="marker-eds" /></figure>
  `);
  await comparePage.waitForTimeout(200);
  await comparePage.screenshot({ path: sideBySide, fullPage: true });

  await browser.close();
  console.log(JSON.stringify({ refNav, localNav, sideBySide }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});