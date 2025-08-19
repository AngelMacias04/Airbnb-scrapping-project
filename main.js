const puppeteer = require("puppeteer");

(async () => {
  const browser = await puppeteer.launch({
    headless: false, // run with UI (not headless)
    defaultViewport: null, // allow full window size
    args: ["--start-maximized"] // start in full screen / maximized
  });

  const page = await browser.newPage();
  await page.goto("https://www.airbnb.mx", { waitUntil: "networkidle2" });

  // keep the browser open for demo
  // await browser.close();
})();