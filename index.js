const { chromium } = require("playwright");

const CONFIG = {
  url: "https://news.ycombinator.com/newest",
  articleCount: 100,
  headless: false,
};

async function launchBrowser() {
  const browser = await chromium.launch({ headless: CONFIG.headless });
  const context = await browser.newContext();
  const page = await context.newPage();
  return { browser, page };
}

async function collectTimestamps(page, targetCount) {
  const timestamps = [];

  while (timestamps.length < targetCount) {
    const pageTimestamps = await page.$$eval(".age", elements =>
      elements.map(el => el.getAttribute("title"))
    );

    timestamps.push(...pageTimestamps);

    if (timestamps.length >= targetCount) break;

    const moreLink = await page.$("a.morelink");
    if (!moreLink) {
      throw new Error(
        `Pagination stopped early. Collected only ${timestamps.length} articles.`
      );
    }

    await moreLink.click();
    await page.waitForLoadState("networkidle");
  }

  return timestamps.slice(0, targetCount);
}

function validateNewestToOldest(timestamps) {
  const dates = timestamps.map(ts => new Date(ts));

  for (let i = 0; i < dates.length - 1; i++) {
    if (dates[i] < dates[i + 1]) {
      return {
        isValid: false,
        failureIndex: i,
        current: dates[i],
        next: dates[i + 1],
      };
    }
  }

  return { isValid: true };
}

function reportResult(result, total) {
  if (result.isValid) {
    console.log("--SORT VALIDATION PASSED--");
    console.log(`${total} articles verified`);
    console.log("Order: newest → oldest");
  } else {
    console.error("--SORT VALIDATION FAILED--");
    console.error(`Failure at index ${result.failureIndex}`);
    console.error(`Current: ${result.current.toISOString()}`);
    console.error(`Next:    ${result.next.toISOString()}`);
    process.exit(1);
  }
}

async function sortHackerNewsArticles() {
  console.log("Starting Hacker News sorting validation");
  console.log(`URL: ${CONFIG.url}`);
  console.log(`Articles to validate: ${CONFIG.articleCount}\n`);

  const { browser, page } = await launchBrowser();

  try {
    await page.goto(CONFIG.url);

    const timestamps = await collectTimestamps(
      page,
      CONFIG.articleCount
    );

    const validationResult = validateNewestToOldest(timestamps);

    reportResult(validationResult, CONFIG.articleCount);
  } catch (error) {
    console.error("Unexpected error occurred");
    console.error(error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

(async () => {
  await sortHackerNewsArticles();
})();
//sortHackerNewsArticles();
