import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1320, height: 820 },
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(process.env.STORY_URL || "http://127.0.0.1:4173/", {
    waitUntil: "networkidle",
  });
  await p.click(".start");
  await p.click(".skip");
  await p
    .locator('[data-line="900"]')
    .evaluate((e) => e.scrollIntoView({ block: "center" }));
  await p.locator(".stage canvas").waitFor({ timeout: 12000 });
  await p.waitForTimeout(1100);
  await p.screenshot({ path: "screenshots/rakhi.jpg" });
  for (const [width, height] of [
    [1320, 820],
    [320, 568],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    for (const scene of [8, 13]) {
      await p
        .locator("#s" + scene + " h2")
        .evaluate((e) => e.scrollIntoView({ block: "center" }));
      await p.locator(".s" + scene + " .cityNames").waitFor({ timeout: 5000 });
      await p.waitForTimeout(250);
      const labels = await p.locator(".cityNames span").evaluateAll((nodes) =>
        nodes.map((e) => {
          const r = e.getBoundingClientRect();
          return [
            e.textContent,
            !document
              .elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)
              .some((node) => node.closest(".guide,header button")) &&
              r.left >= 0 &&
              r.right <= innerWidth &&
              r.top > 0 &&
              r.bottom < innerHeight,
          ];
        }),
      );
      assert.deepEqual(labels, [
        ["Belagavi", true],
        ["Jaipur", true],
      ]);
      if (scene === 8)
        await p.screenshot({ path: "screenshots/cities" + width + ".jpg" });
    }
    console.log(width, "Both city labels visible");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
