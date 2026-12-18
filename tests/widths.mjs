import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
    viewport: { width: 320, height: 568 },
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await p.addInitScript(() =>
    Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 2 }),
  );
  await p.clock.setFixedTime(new Date(2026, 5, 5, 23, 11));
  await p.goto("http://127.0.0.1:4173/");
  await p.locator(".time").waitFor({ timeout: 15000 });
  await p.tap(".start");
  await p.tap(".skip");
  await p.locator("#s2").evaluate((x) => x.scrollIntoView());
  await p.locator(".portrait").waitFor({ timeout: 4000 });
  await p.screenshot({ path: "screenshots/fallback.jpg" });
  for (let i = 0; i < 6; i++) await p.tap(".actor");
  await p.locator(".actor b").waitFor();
  await p.locator(".envelope").evaluate((x) => x.click());
  await p.locator("#s19 .pill").evaluate((x) => x.click());
  await p.waitForSelector("#s20");
  for (const [width, height] of [
    [320, 568],
    [360, 800],
    [375, 812],
    [390, 844],
    [412, 915],
    [430, 932],
    [768, 1024],
    [844, 390],
    [1440, 900],
  ]) {
    await p.setViewportSize({ width, height });
    const result = await p.evaluate(async () => {
      const over = [];
      for (const section of [
        ...document.querySelectorAll("section"),
      ].reverse()) {
        section.scrollIntoView();
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
        if (document.documentElement.scrollWidth > innerWidth)
          over.push(section.id);
        for (const text of section.querySelectorAll("p,h1,h2,h3,button")) {
          const rect = text.getBoundingClientRect();
          if (rect.left < -2 || rect.right > innerWidth + 2)
            over.push(text.textContent.slice(0, 26));
        }
      }
      return over;
    });
    console.log(width, result);
    assert.deepEqual(result, []);
  }
  assert.deepEqual(errors, []);
  console.log("Passed fallback, real-time wish and all chapter widths");
} finally {
  await browser.close();
}

