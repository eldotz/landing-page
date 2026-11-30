import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";

const articles = [
  { slug: "how-to-build-a-saas-product-from-scratch", fixture: "saas", images: 6, diagrams: 1 },
  { slug: "in-house-vs-outsourced-software-development", fixture: "development-team", images: 3, diagrams: 2 },
];
const normalize = (text) => text.replace(/\s+/gu, " ").trim();
// Repeated page furniture and an editor shortcut are not article copy.
const editorText = new Set(["ELDOTZ / SOFTWARE DEVELOPMENT", "Ask for changes", "Ctrl Shift X"]);

async function originalLines(name) {
  const text = await readFile(new URL(`./fixtures/writer/${name}.txt`, import.meta.url), "utf8");
  return text.split(/\r?\n/u)
    .map((line) => normalize(line.replace(/^[•*]\s*/u, "")))
    .filter((line) => line && !editorText.has(line));
}

for (const article of articles) {
  test(`${article.slug}: preserves every original paragraph, heading, bullet, and table cell without JavaScript`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    try {
      const page = await context.newPage();
      const response = await page.goto(`${baseURL}/blog/${article.slug}`);
      expect(response.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("color", "rgb(238, 239, 233)");
      const fullText = normalize(await page.locator("article").innerText());
      for (const line of await originalLines(`${article.fixture}-full`)) {
        expect(fullText, `Missing original full-article text: ${line}`).toContain(line);
      }
      const shortVersion = page.locator(".article-short-version");
      await page.getByText("Read the short version", { exact: true }).click();
      await expect(shortVersion).toHaveAttribute("open", "");
      const shortText = normalize(await shortVersion.innerText());
      for (const line of await originalLines(`${article.fixture}-short`)) {
        expect(shortText, `Missing original short-version text: ${line}`).toContain(line);
      }
      await expect(page.locator(".article-image img, .article-visual img")).toHaveCount(article.images);
      await expect(page.locator(".article-diagram")).toHaveCount(article.diagrams);
      // No invented checklist or extra workflow is appended to the writer's copy.
      await expect(page.locator(".article-checklist, .flow-chart")).toHaveCount(0);
    } finally {
      await context.close();
    }
  });

  test(`${article.slug}: linked from the index, hydrates cleanly, and serves every original image`, async ({ page, request }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    await page.goto("/blog");
    await page.locator(`.blog-card[href="/blog/${article.slug}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/blog/${article.slug}$`));
    await page.getByText("Read the short version", { exact: true }).click();
    await expect(page.locator(".article-short-version")).toHaveAttribute("open", "");
    for (const image of await page.locator(".article-image img, .article-visual img").all()) {
      await expect(image).toHaveAttribute("alt", /.+/);
      const response = await request.get(await image.getAttribute("src"));
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("image/webp");
      await image.scrollIntoViewIfNeeded();
      expect(await image.evaluate(async (element) => { await element.decode(); return element.naturalWidth > 0; })).toBe(true);
    }
    for (const href of await page.locator(".article-aside ol a").evaluateAll((links) => links.map((link) => link.getAttribute("href")))) {
      await expect(page.locator(href)).toHaveCount(1);
    }
    expect(errors).toEqual([]);
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`${article.slug}: images, tables, diagrams, and the short version fit ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/blog/${article.slug}`);
      await page.evaluate(() => document.fonts.ready);
      await page.getByText("Read the short version", { exact: true }).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      for (const diagram of await page.locator(".article-diagram").all()) {
        expect(await diagram.evaluate((element) => element.getBoundingClientRect().right <= innerWidth)).toBe(true);
      }
    });
  }
}
