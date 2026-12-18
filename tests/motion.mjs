import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 1.5,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(12000);
  await page.goto(process.env.STORY_URL || "http://127.0.0.1:4173/", {
    waitUntil: "networkidle",
  });
  await page.tap(".start");
  await page.tap(".skip");
  const center = async (s) =>
    page.locator(s).evaluate((el) => el.scrollIntoView({ block: "center" }));
  await center("#s16 h2");
  await page.locator(".mirror").waitFor();
  await page.waitForTimeout(1200);
  for (const height of [844, 756, 844]) {
    await page.setViewportSize({ width: 390, height });
    await page.waitForTimeout(400);
    let frame = await page.locator(".mirror").boundingBox();
    console.log("mirror", height, frame);
    assert(frame.y >= 0 && frame.y + frame.height < height * 0.36);
    await page.screenshot({ path: "screenshots/mirror" + height + ".jpg" });
  }
  await center("#s17 h2");
  await page.waitForTimeout(950);
  const result = await page.evaluate(async () => {
    const dest =
      document.querySelector('[data-line="2269"]').getBoundingClientRect().top -
      innerHeight * 0.47;
    const from = scrollY,
      start = performance.now(),
      dt = [];
    let last = start;
    await new Promise((done) =>
      requestAnimationFrame(function frame(t) {
        if (t > last) dt.push(t - last);
        last = t;
        window.scrollTo(0, from + dest * Math.min(1, (t - start) / 1900));
        if (t - start < 3600) requestAnimationFrame(frame);
        else done();
      }),
    );
    dt.sort((a, b) => a - b);
    return {
      frames: dt.length,
      median: dt[Math.floor(dt.length / 2)],
      p95: dt[Math.floor(dt.length * 0.95)],
      long: dt.filter((t) => t > 50).length,
      max: dt.at(-1),
    };
  });
  console.log(result);
  await page.screenshot({ path: "screenshots/transition.jpg" });
  assert(await page.locator("main.bright.after").count());
  await center("#s17 h2");
  await page.locator(".s17.room").waitFor();
  await center("#s7 .lanterns");
  await page.waitForTimeout(900);
  await page.screenshot({ path: "screenshots/lantern-tip.jpg" });
  if (!process.env.BASELINE) {
    const text = await page.locator("main").innerText();
    assert(!/video calls|voice calls|read all six memories/i.test(text));
    assert(
      text.includes("WhatsApp messages.") &&
        text.includes("happen on WhatsApp."),
    );
    assert(text.includes("Tap each lantern"));
    assert.equal(await page.locator(".lanterns button").count(), 6);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
