import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const baseURL = new URL(process.argv[2] ?? "http://127.0.0.1:3100");
const output = "docs/design/screens";
await mkdir(output, { recursive: true });

const browser = await chromium.launch();
try {
  for (const [device, viewport] of [
    ["", { width: 1440, height: 900 }],
    [".mobile", { width: 390, height: 844 }],
  ]) {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({ viewport, colorScheme });
      for (const [screen, path] of [["home", "/"], ["login", "/login"]]) {
        const response = await page.goto(new URL(path, baseURL).href);
        if (!response?.ok()) throw new Error(`Could not capture ${path}.`);
        await page.locator("main h1").waitFor();
        await page.screenshot({
          path: `${output}/DS-p37-${screen}${device}.${colorScheme}.png`,
          fullPage: true,
        });
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
}
