import { chromium } from "playwright";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORE_MEDIA =
  process.env.PARITY_MEDIA_DIR ??
  "/cursor/stores/bc-8151cb9b-c3d5-4dcc-adc9-244d0041e27c/media";

const VIEWPORT = { width: 1280, height: 800 };
const LOCAL_URL = process.env.PARITY_LOCAL_URL ?? "http://127.0.0.1:3847/cregis-earn";
const REF_URL =
  process.env.PARITY_REF_URL ?? "https://eds-ued.github.io/work-cregis-desktop/";

async function shot(page, url, outfile) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 90_000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: outfile, fullPage: false });
}

async function main() {
  await mkdir(STORE_MEDIA, { recursive: true });
  await mkdir(path.join(__dirname, "../.parity-out"), { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const refOut = path.join(STORE_MEDIA, "reference-work-cregis-desktop.png");
  const localOut = path.join(STORE_MEDIA, "cregis-earn-local.png");
  const sideBySide = path.join(STORE_MEDIA, "cregis-earn-reference-parity.png");

  await shot(page, REF_URL, refOut);
  await shot(page, LOCAL_URL, localOut);

  const refB64 = (await readFile(refOut)).toString("base64");
  const localB64 = (await readFile(localOut)).toString("base64");

  const comparePage = await context.newPage();
  await comparePage.setViewportSize({ width: 2560, height: 800 });
  await comparePage.setContent(`
    <style>
      * { margin: 0; box-sizing: border-box; }
      body { display: flex; font-family: system-ui, sans-serif; background: #111; }
      figure { flex: 1; display: flex; flex-direction: column; }
      figcaption { color: #eee; font-size: 12px; padding: 6px 8px; background: #222; }
      img { width: 1280px; height: 800px; display: block; }
    </style>
    <figure><figcaption>reference: work-cregis-desktop</figcaption><img src="data:image/png;base64,${refB64}" /></figure>
    <figure><figcaption>marker-eds /cregis-earn</figcaption><img src="data:image/png;base64,${localB64}" /></figure>
  `);
  await comparePage.waitForTimeout(300);
  await comparePage.screenshot({ path: sideBySide, fullPage: false });

  await browser.close();
  console.log(JSON.stringify({ refOut, localOut, sideBySide }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});