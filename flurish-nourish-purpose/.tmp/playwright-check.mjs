import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3000/ingredients/burdock-root";
const screenshotPath = process.argv[3] ?? ".tmp/playwright-check.png";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
await page.goto(url, { waitUntil: "networkidle" });

const info = await page.evaluate(() => {
  const images = Array.from(document.querySelectorAll("img")).map((img) => ({
    src: img.currentSrc || img.src,
    width: img.naturalWidth,
    height: img.naturalHeight,
    clientWidth: img.clientWidth,
    clientHeight: img.clientHeight,
    alt: img.alt,
    display: getComputedStyle(img).display,
    visibility: getComputedStyle(img).visibility,
    opacity: getComputedStyle(img).opacity,
  }));

  return {
    title: document.title,
    imageCount: images.length,
    brokenImages: images.filter((img) => img.width === 0 || img.height === 0),
    bodyText: document.body.innerText.slice(0, 500),
  };
});

console.log(JSON.stringify({
  title: info.title,
  imageCount: info.imageCount,
  brokenCount: info.brokenImages.length,
  brokenImages: info.brokenImages.slice(0, 25),
  bodyText: info.bodyText,
}, null, 2));
await page.screenshot({ path: screenshotPath, fullPage: true });
await browser.close();
