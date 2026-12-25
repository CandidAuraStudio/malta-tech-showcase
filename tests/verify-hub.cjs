#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

function loadPlaywright() {
  for (const pkg of ["playwright", "playwright-core"]) {
    try {
      return require(pkg);
    } catch (_) {}
  }
  throw new Error(
    "Neither 'playwright' nor 'playwright-core' was found. Install playwright or set NODE_PATH."
  );
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

function startStaticServer(projectDir, subfolderName) {
  return new Promise((resolve, reject) => {
    const prefix = "/" + subfolderName;
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url, "http://127.0.0.1");
      let pathname = decodeURIComponent(reqUrl.pathname);

      if (pathname === prefix) {
        res.writeHead(302, { Location: prefix + "/" });
        res.end();
        return;
      }

      if (!pathname.startsWith(prefix + "/")) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }

      let relPath = pathname.slice((prefix + "/").length);
      if (!relPath || relPath.endsWith("/")) relPath += "index.html";

      const fullPath = path.resolve(projectDir, relPath);
      if (!fullPath.startsWith(path.resolve(projectDir))) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
      }

      fs.readFile(fullPath, (err, content) => {
        if (err) {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        const ext = path.extname(fullPath).toLowerCase();
        res.writeHead(200, {
          "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
          "Cache-Control": "no-cache"
        });
        res.end(content);
      });
    });

    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({
        server,
        url: `http://127.0.0.1:${port}${prefix}/`
      });
    });
  });
}

async function launchBrowser(pw) {
  const chromePaths = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ];
  const systemChrome = chromePaths.find((p) => fs.existsSync(p));
  try {
    return await pw.chromium.launch({ headless: true });
  } catch (err) {
    if (systemChrome) {
      return await pw.chromium.launch({ headless: true, executablePath: systemChrome });
    }
    throw err;
  }
}

async function assertNoOverflow(page, label) {
  const dims = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));
  assert.ok(
    dims.scrollWidth <= dims.clientWidth,
    `[${label}] Horizontal overflow detected: scrollWidth=${dims.scrollWidth} > clientWidth=${dims.clientWidth}`
  );
}

async function runViewportSuite(browser, baseUrl, profile) {
  console.log(`\n=== Running suite: ${profile.name} (${profile.viewport.width}x${profile.viewport.height}) ===`);

  const context = await browser.newContext({
    viewport: profile.viewport,
    acceptDownloads: true,
    serviceWorkers: "allow"
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && !res.url().includes("favicon.ico")) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  // 1. Load & verify zero overflow + manifest + Service Worker
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await assertNoOverflow(page, `${profile.name} initial load`);

  const manifestStatus = await page.evaluate(async () => {
    const res = await fetch("./manifest.webmanifest");
    const json = await res.json();
    return { status: res.status, display: json.display, iconSrc: json.icons?.[0]?.src };
  });
  assert.equal(manifestStatus.status, 200, "manifest.webmanifest should return 200");
  assert.equal(manifestStatus.display, "standalone", "manifest display should be standalone");
  assert.equal(manifestStatus.iconSrc, "./icon.svg", "manifest icon should use relative ./icon.svg");

  const swState = await page.evaluate(async () => {
    if (!("serviceWorker" in navigator)) return { supported: false };
    const reg = await navigator.serviceWorker.ready;
    return {
      supported: true,
      activeState: reg.active ? reg.active.state : null,
      scope: reg.scope
    };
  });
  assert.equal(swState.supported, true, "ServiceWorker should be supported");
  assert.ok(
    swState.activeState === "activated" || swState.activeState === "activating",
    `ServiceWorker should be active, got: ${swState.activeState}`
  );
  console.log(`  [PASS] PWA manifest & Service Worker active (${swState.scope})`);

  // Verify Install App button & iOS tooltip fallback
  await page.click("#install-app-btn");
  assert.equal(await page.isVisible("#install-ios-tip"), true, "Install iOS tip should appear on click");
  await page.click("#close-install-tip");
  assert.equal(await page.isVisible("#install-ios-tip"), false, "Install iOS tip should dismiss cleanly");
  console.log("  [PASS] Install App tooltip toggle");

  // 2. Demo A: Queue ticket + reload persistence + Staff advance + A4 QR poster
  assert.equal((await page.textContent("#queue-serving-number")).trim(), "#11");
  await page.click("#take-ticket-btn");
  assert.equal((await page.textContent("#my-ticket-number")).trim(), "#14");
  assert.equal((await page.textContent("#my-ticket-ahead")).trim(), "2");

  // Reload to verify localStorage persistence
  await page.reload({ waitUntil: "networkidle" });
  assert.equal((await page.textContent("#my-ticket-number")).trim(), "#14", "Ticket #14 should persist after reload");

  // Staff View advance 3 times -> #14 becomes Now Serving
  await page.click("#queue-mode-staff");
  await page.click("#call-next-btn"); // #12
  await page.click("#call-next-btn"); // #13
  await page.click("#call-next-btn"); // #14
  assert.equal((await page.textContent("#staff-serving-number")).trim(), "#14");

  await page.click("#queue-mode-customer");
  assert.equal((await page.textContent("#my-ticket-badge")).trim(), "It's Your Turn!");

  // Open A4 Counter QR Poster modal
  await page.click("#open-qr-btn");
  assert.equal(await page.evaluate(() => document.getElementById("qr-dialog").open), true);
  assert.equal(await page.locator("#qr-svg-container svg").count(), 1, "QR SVG should render");
  assert.equal(await page.locator("#qr-printable-card .qr-step").count(), 3, "A4 poster should have 3 scan steps");
  await assertNoOverflow(page, `${profile.name} QR poster modal`);
  await page.click("#close-qr-btn");
  await page.waitForFunction(() => !document.getElementById("qr-dialog").open);
  console.log("  [PASS] Demo A Queue + reload persistence + Staff advance + A4 QR poster");

  // 3. Demo B: Quote Calculator total + valid wa.me link
  await page.click("#tab-quote");
  await page.click('label[for="quote-service-deep-clean"]');
  await page.click('label[for="quote-size-2-bed"]');
  await page.click('label[for="quote-addon-balcony"]');
  await page.click('label[for="quote-addon-oven"]');
  await page.locator("#quote-areas label", { hasText: "St. Julian's" }).click();
  await page.waitForFunction(() => document.getElementById("quote-total-price").textContent.trim() === "€140");

  const quoteWaHref = await page.getAttribute("#quote-whatsapp-btn", "href");
  assert.ok(quoteWaHref.startsWith("https://wa.me/35699123456?text="), "Quote wa.me link should be valid");
  const decodedQuoteWa = decodeURIComponent(quoteWaHref);
  assert.ok(decodedQuoteWa.includes("Deep Clean"), "Quote wa.me text should include Deep Clean");
  assert.ok(decodedQuoteWa.includes("St. Julian's"), "Quote wa.me text should include St. Julian's");
  assert.ok(decodedQuoteWa.includes("€140"), "Quote wa.me text should include €140");
  await assertNoOverflow(page, `${profile.name} Demo B Quote`);
  console.log("  [PASS] Demo B Quote Calculator (€140) & valid wa.me link");

  // 4. Demo C: Job Tracker #104 lookup + new job creation + advance + pickup alert
  await page.click("#tab-tracker");
  await page.fill("#ticket-lookup-input", "104");
  await page.click('#tracker-lookup-form button[type="submit"]');
  const resultText = await page.textContent("#tracker-result-card");
  assert.ok(resultText.includes("iPhone 15 Screen Repair"), "#104 should show iPhone 15 Screen Repair");
  assert.ok(resultText.includes("Ready for Pickup"), "#104 should show Ready for Pickup");
  assert.ok(resultText.includes("€145"), "#104 should show €145");

  await page.click("#tracker-mode-admin");
  await page.fill("#new-job-customer", "Elena Attard");
  await page.fill("#new-job-item", "iPad Glass Repair");
  await page.fill("#new-job-price", "80");
  await page.fill("#new-job-notes", "Screen fitted and tested");
  await page.click('#add-job-form button[type="submit"]');

  const firstAdminCard = page.locator("#admin-jobs-list .admin-job-card").first();
  const cardText = await firstAdminCard.textContent();
  assert.ok(cardText.includes("#107"), "New job should be Ticket #107");
  assert.ok(cardText.includes("Elena Attard"), "New job should list Elena Attard");

  // Advance twice: Received -> In Progress -> Ready for Pickup
  await firstAdminCard.locator("button").click();
  await firstAdminCard.locator("button").click();
  const pickupHref = await firstAdminCard.locator("a").getAttribute("href");
  const decodedPickup = decodeURIComponent(pickupHref);
  assert.ok(decodedPickup.includes("Hi Elena Attard, your iPad Glass Repair (Ticket #107) is ready for pickup"));
  assert.ok(decodedPickup.includes("€80"));
  await assertNoOverflow(page, `${profile.name} Demo C Tracker`);
  console.log("  [PASS] Demo C Job Tracker (#104 lookup + #107 creation & pickup alert)");

  // 5. EN | MT Language Toggle across all 3 demos
  await page.click("#lang-mt");
  assert.equal(await page.evaluate(() => document.documentElement.lang), "mt");
  assert.equal(await page.getAttribute("#lang-mt", "aria-pressed"), "true");
  assert.equal(await page.getAttribute("#lang-en", "aria-pressed"), "false");
  assert.equal((await page.textContent("#tab-queue")).trim(), "Kju Live");
  assert.equal((await page.textContent("#tab-quote")).trim(), "Kwotazzjoni");
  assert.equal((await page.textContent("#tab-tracker")).trim(), "Stat tax-Xogħol");
  await assertNoOverflow(page, `${profile.name} Maltese Tracker`);

  await page.click("#tab-quote");
  assert.ok((await page.textContent("#quote-whatsapp-btn")).includes("Ibbukkja dan il-Prezz fuq WhatsApp"));
  await assertNoOverflow(page, `${profile.name} Maltese Quote`);

  await page.click("#tab-queue");
  assert.equal((await page.textContent("#queue-mode-customer")).trim(), "Klijent");
  await assertNoOverflow(page, `${profile.name} Maltese Queue`);

  // Switch back to EN
  await page.click("#lang-en");
  assert.equal(await page.evaluate(() => document.documentElement.lang), "en");
  console.log("  [PASS] EN | MT bilingual toggle across Queue, Quote & Tracker (0 overflow)");

  // 6. Client Cloner Modal: Live Preview + JSON Download
  await page.click("#open-cloner-btn");
  assert.equal(await page.evaluate(() => document.getElementById("cloner-dialog").open), true);

  await page.fill("#cloner-business-name", "Mdina Detail Studio");
  await page.fill("#cloner-tagline", "Same-day detailing across Malta. Fixed prices.");
  await page.fill("#cloner-whatsapp", "+356 7900 1122");
  await page.selectOption("#cloner-default-tab", "quote");
  await page.click('#cloner-accent-presets button[data-color="#0d9488"]');

  const firstServiceRow = page.locator("#cloner-services-list .cloner-service-row").first();
  await firstServiceRow.locator(".cloner-service-name").fill("Exterior Foam Wash");
  await firstServiceRow.locator(".cloner-service-price").fill("60");

  // Verify Download config.json
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.click("#cloner-download-btn")
  ]);
  assert.equal(download.suggestedFilename(), "config.json");
  const downloadPath = await download.path();
  const downloadedJson = JSON.parse(fs.readFileSync(downloadPath, "utf8"));
  assert.equal(downloadedJson.businessName, "Mdina Detail Studio");
  assert.equal(downloadedJson.tagline, "Same-day detailing across Malta. Fixed prices.");
  assert.equal(downloadedJson.accentColor, "#0d9488");
  assert.equal(downloadedJson.whatsappNumber, "+35679001122");
  assert.equal(downloadedJson.defaultTab, "quote");
  assert.equal(downloadedJson.quoteDemo.services[0].name, "Exterior Foam Wash");
  assert.equal(downloadedJson.quoteDemo.services[0].price, 60);

  // Verify Apply Live Preview
  await page.click("#cloner-apply-btn");
  await page.waitForFunction(() => !document.getElementById("cloner-dialog").open);

  assert.equal((await page.textContent("#brand-name")).trim(), "Mdina Detail Studio");
  assert.equal((await page.textContent("#hero-subheadline")).trim(), "Same-day detailing across Malta. Fixed prices.");
  assert.ok(page.url().includes("shop=Mdina+Detail+Studio"), `URL should update ?shop=, got ${page.url()}`);

  const appliedAccent = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue("--brand-light").trim()
  );
  assert.equal(appliedAccent, "#0d9488", "Accent color CSS variable should update");
  assert.equal(await page.getAttribute("#tab-quote", "aria-selected"), "true", "Default tab should switch to quote");

  const updatedQuoteText = await page.textContent("#quote-services");
  assert.ok(updatedQuoteText.includes("Exterior Foam Wash"), "Quote service name should update live");
  assert.ok(updatedQuoteText.includes("€60"), "Quote service price should update live");

  const heroWaAfter = await page.getAttribute("#hero-whatsapp-cta", "href");
  assert.ok(heroWaAfter.startsWith("https://wa.me/35679001122?text="), "WhatsApp number should update live");
  await assertNoOverflow(page, `${profile.name} after Client Cloner`);
  console.log("  [PASS] Client Cloner live preview, ?shop= URL sync & config.json download");

  // 7. Final error assertions
  assert.deepEqual(consoleErrors, [], `Console errors encountered: ${consoleErrors.join("; ")}`);
  assert.deepEqual(pageErrors, [], `Page errors encountered: ${pageErrors.join("; ")}`);
  assert.deepEqual(failedRequests, [], `Failed HTTP requests: ${failedRequests.join("; ")}`);
  console.log(`  [PASS] 0 console errors, 0 page errors, 0 failed requests`);

  await context.close();
}

async function main() {
  const pw = loadPlaywright();
  const projectDir = path.resolve(__dirname, "..");
  const { server, url } = await startStaticServer(projectDir, "malta-tech-showcase");

  let browser;
  try {
    browser = await launchBrowser(pw);
    const profiles = [
      { name: "Desktop", viewport: { width: 1280, height: 800 } },
      { name: "Mobile", viewport: { width: 390, height: 844 } }
    ];

    for (const profile of profiles) {
      await runViewportSuite(browser, url, profile);
    }

    console.log("\nALL PLAYWRIGHT VERIFICATION CHECKS PASSED (DESKTOP + MOBILE)!");
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error("\nVERIFICATION FAILED:", err);
  process.exit(1);
});
