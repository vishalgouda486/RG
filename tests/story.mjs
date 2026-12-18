import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await browser.newPage({ viewport: { width: 1360, height: 850 } });
const errors = [];
p.on("pageerror", (e) => {
  console.error(e);
  errors.push(e);
});
p.on("console", (e) => {
  if (e.type() === "error") errors.push(e.text());
});
p.setDefaultTimeout(15000);
const wait = (t) => p.waitForTimeout(t),
  el = (s) => p.locator(s),
  click = async (s) => el(s).click(),
  snap = async (s) => {
    await wait(550);
    await p.screenshot({ path: "screenshots/" + s + ".jpg", quality: 85 });
  };
async function go(s) {
  await el(s).evaluate((x) => x.scrollIntoView({ block: "center" }));
  await wait(160);
}
async function width() {
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
}
try {
  await p.goto("http://127.0.0.1:4173/");
  await p.evaluate(() => document.fonts.ready);
  await p.waitForLoadState("networkidle");
  await wait(680);
  await snap("desktop");
  for (const [widthPx, height] of [
    [320, 568],
    [360, 800],
    [375, 812],
    [390, 844],
    [412, 915],
    [430, 932],
    [768, 1024],
    [844, 390],
  ]) {
    await p.setViewportSize({ width: widthPx, height });
    await width();
    if ([320, 390, 844].includes(widthPx)) await snap("intro" + widthPx);
  }
  await p.setViewportSize({ width: 390, height: 844 });
  for (let i = 0; i < 6; i++) await click(".start");
  await snap("title");
  await go("#s2 h2");
  await wait(1800);
  await snap("room");
  await go('[data-line="900"]');
  await snap("name");
  await click('[aria-label="Reduce motion"]');
  for (let i = 0; i < 5; i++) await click(".guide");
  await click(".close");
  for (let i = 4; i <= 18; i++) {
    console.log(i);
    await go("#s" + i + " h2");
    await width();
    if (i === 5) {
      await go(".laptop");
      await snap("laptop");
      await click(".laptop");
    }
    if (i === 7 || i === 10) {
      const sel = i === 7 ? ".lanterns button" : ".flowers button";
      await go(i === 7 ? ".lanterns" : ".flowers");
      await snap("garden" + i);
      for (let j = 0; j < (i === 7 ? 6 : 12); j++) {
        await el(sel).nth(j).click();
        await click(".close");
      }
      if (i === 10) {
        await click(".hiddenFlower");
        await click(".close");
      }
    }
    if (i === 9) {
      await click(".scan button");
      await click(".scan button:first-of-type");
      await click(".scan button:last-of-type");
    }
    if (i === 11)
      for (let j = 0; j < 6; j++) await click("nav button:last-child");
    if (i === 12)
      for (let j = 0; j < 3; j++) await el("#s12 button").nth(j).click();
    if (i === 14) {
      await click(".infinity");
      await click(".close");
    }
    if (i === 15) {
      await go(".clock");
      await snap("clock");
      await click(".wish");
      await go('[data-line="2171"]');
    }
    if (i === 17) {
      await go('[data-line="2335"]');
      await snap("colour");
    }
  }
  await go(".envelope");
  await snap("envelope");
  await click(".envelope");
  assert((await el("#letter p").count()) > 60);
  await go("#letter p:first-child");
  await snap("letter");
  await click("#s19 .pill");
  await go("#s20 h2");
  await snap("flowers");
  await go("#s20 .pill:last-of-type");
  await wait(4500);
  await snap("end");
  await click("#s20 .pill:last-of-type");
  await click('[aria-label="Chapters"]');
  await click(".chapter:last-child");
  await click("#s20 .pill:first-of-type");
  await el(".start").waitFor();
  assert.deepEqual(errors, []);
  console.log("Walkthrough complete");
} finally {
  await browser.close();
}
