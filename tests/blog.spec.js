import { test, expect } from "@playwright/test";
import { blogPosts } from "../src/data/blog.js";

const pricingPosts = blogPosts.filter((post) => post.cta);

test("blog index features the new guides and shows the current guide count", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("color", "rgb(238, 239, 233)");
  await expect(page.locator(".blog-hero-index")).toHaveText(`${String(blogPosts.length).padStart(2, "0")} FIELD GUIDES / 01`);
  await expect(page.locator(".blog-card")).toHaveCount(blogPosts.length);
  await expect(page.locator(".blog-card-featured")).toHaveAttribute("href", `/blog/${blogPosts[0].slug}`);
  for (const post of pricingPosts) {
    await expect(page.getByRole("link", { name: new RegExp(post.title.replace(/[?]/g, "\\?"), "i") })).toBeVisible();
  }
});

for (const post of pricingPosts) {
  test(`${post.slug}: all content, tables, and diagrams survive prerendering`, async ({ browser, baseURL, request }) => {
    const response = await request.get(`/blog/${post.slug}`);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(post.title);
    expect(html).not.toContain("<!--app-html-->");

    const context = await browser.newContext({ javaScriptEnabled: false });
    try {
      const page = await context.newPage();
      await page.goto(`${baseURL}/blog/${post.slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(post.title);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("color", "rgb(238, 239, 233)");
      await expect(page.locator(".article-visual svg")).toHaveAttribute("aria-label", /.+/);
      await expect(page.locator(".article-section")).toHaveCount(post.sections.length);
      await expect(page.getByRole("figure", { name: post.flow.title, exact: true }).getByRole("listitem")).toHaveCount(post.flow.steps.length);
      for (const [index, section] of post.sections.entries()) {
        const rendered = page.locator(`#section-${index + 1}`);
        for (const paragraph of section.paragraphs) await expect(rendered).toContainText(paragraph);
        for (const bullet of section.bullets ?? []) await expect(rendered).toContainText(bullet);
        if (section.comparison) {
          const table = page.getByRole("table", { name: section.comparison.caption });
          await expect(table.getByRole("row")).toHaveCount(section.comparison.rows.length + 1);
          for (const row of section.comparison.rows) {
            for (const cell of row) await expect(table).toContainText(cell);
          }
        }
      }
      await expect(page.locator(".article-cta")).toContainText(post.cta.prompt);
      await expect(page.getByRole("link", { name: "Talk through your project" })).toHaveAttribute("href", "/#contact");
    } finally {
      await context.close();
    }
  });

  test(`${post.slug}: hydrates cleanly and table-of-contents links resolve`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    await page.goto(`/blog/${post.slug}`, { waitUntil: "networkidle" });
    const links = page.locator(".article-aside ol a");
    await expect(links).toHaveCount(post.sections.length);
    for (const href of await links.evaluateAll((elements) => elements.map((element) => element.getAttribute("href")))) {
      await expect(page.locator(href)).toHaveCount(1);
    }
    await links.last().click();
    await expect(page).toHaveURL(new RegExp(`#section-${post.sections.length}$`));
    await expect(page.locator(`#section-${post.sections.length} h2`)).toBeInViewport();
    expect(errors).toEqual([]);
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`${post.slug}: contains tables and diagrams at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/blog/${post.slug}`);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      for (const table of await page.locator(".article-table").all()) {
        expect(await table.evaluate((element) => element.scrollWidth >= element.clientWidth)).toBe(true);
      }
      await expect(page.locator(".flow-chart").first().getByRole("listitem")).toHaveCount(post.flow.steps.length);
    });
  }
}

test("blog cards reveal once as they enter the viewport", async ({ page }) => {
  await page.goto("/blog");
  const card = page.locator(".blog-card").last();
  await expect(card).not.toHaveClass(/blog-reveal/);
  await card.evaluate((element) => {
    element.dataset.animationStarts = "0";
    element.addEventListener("animationstart", () => {
      element.dataset.animationStarts = String(Number(element.dataset.animationStarts) + 1);
    });
  });
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveClass(/blog-reveal/);
  await expect(card).toHaveCSS("opacity", "1");
  await expect(card).toHaveAttribute("data-animation-starts", "1");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute("data-animation-starts", "1");
});

test("article sections reveal on scroll without blocking anchor navigation", async ({ page }) => {
  await page.goto(`/blog/${blogPosts[0].slug}`);
  const section = page.locator(".article-body > .article-section").last();
  await expect(section).not.toHaveClass(/blog-reveal/);
  await section.scrollIntoViewIfNeeded();
  await expect(section).toHaveClass(/blog-reveal/);
  await expect(section).toHaveCSS("opacity", "1");
  const link = page.locator(".article-aside ol a").first();
  await link.click();
  await expect(page).toHaveURL(/#section-1$/);
  await expect(page.locator("#section-1")).toHaveCSS("opacity", "1");
  await expect(page.locator("#section-1")).toHaveCSS("translate", "none");
});

test("blog hover lifts cards and zooms artwork; keyboard focus stays clear", async ({ page }) => {
  await page.goto("/blog");
  const card = page.locator(".blog-card-featured");
  await card.hover();
  await expect(card).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, -6)");
  await expect(card.locator(".blog-visual")).toHaveCSS("transform", "matrix(1.025, 0, 0, 1.025, 0, 0)");
  await expect(card.locator("h2")).toHaveCSS("color", "rgb(117, 74, 57)");
  await page.mouse.move(0, 0);
  await card.focus();
  await expect(card).toBeFocused();
  await expect(card).toHaveCSS("outline-style", "solid");
  await expect(card).toHaveCSS("opacity", "1");
  await card.press("Enter");
  await expect(page).toHaveURL(new RegExp(`/blog/${blogPosts[0].slug}$`));
});

test("reduced motion disables blog reveals, card lifts, and image zooms", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/blog");
  await expect(page.locator(".blog-reveal")).toHaveCount(0);
  const card = page.locator(".blog-card-featured");
  await card.hover();
  await expect(card).toHaveCSS("transform", "none");
  await expect(card.locator(".blog-visual")).toHaveCSS("transform", "none");
  await page.goto(`/blog/${blogPosts[0].slug}`);
  const section = page.locator(".article-body > .article-section").last();
  await section.scrollIntoViewIfNeeded();
  await expect(section).toHaveCSS("opacity", "1");
  await expect(page.locator(".blog-reveal")).toHaveCount(0);
});

test("switching to reduced motion stops active blog animations", async ({ page }) => {
  await page.goto("/blog");
  const intro = page.locator(".blog-hero-grid > div").first();
  await expect(intro).toHaveClass(/blog-reveal/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(intro).toHaveCSS("animation-name", "none");
  await expect(intro).toHaveCSS("opacity", "1");
  await expect(intro).toHaveCSS("translate", "none");
});

test("blog content stays visible when IntersectionObserver is unavailable", async ({ page }) => {
  await page.addInitScript(() => { window.IntersectionObserver = undefined; });
  await page.goto("/blog");
  await expect(page.locator(".blog-reveal")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".blog-card").last()).toHaveCSS("opacity", "1");
});
