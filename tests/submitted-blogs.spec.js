import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import { getPost } from "../src/data/blog.js";

const batches = await Promise.all(["05-10", "11-17", "18-21", "22-29", "30-31"].map(async (range) =>
  JSON.parse(await readFile(new URL(`../docs/social/batch-${range}.json`, import.meta.url), "utf8")),
));
const topics = batches.flat();
const normalize = (text) => text.normalize("NFKC").replace(/^[•*]\s*/gmu, "").replace(/\s+/gu, " ").trim();
const alternate = ".article-alternate-guide";
const shortVersion = ".article-short-version:not(.article-alternate-guide)";
const articleBlocks = (post) => [
  ...post.introBlocks,
  ...post.sections.flatMap((section) => section.blocks),
];
const source = async (key, version) => readFile(new URL(`./fixtures/writer/batch/${key}-${version}.txt`, import.meta.url), "utf8");
const lines = (text) => text.split(/\r?\n/u).map(normalize).filter(Boolean);

for (const topic of topics) {
  const post = getPost(topic.slug);
  const hasShortVersion = !topic.alternateGuide && topic.source.blogAvailable && topic.source.blog !== topic.source.linkedin;
  const path = `/blog/${topic.slug}${topic.alternateGuide ? "#alternate-guide" : ""}`;

  test(`${topic.key}: every original paragraph and table cell survives without JavaScript`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    try {
      const page = await context.newPage();
      const response = await page.goto(`${baseURL}${path}`);
      expect(response.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(post.title);
      const body = page.locator(topic.alternateGuide ? alternate : "article");
      if (topic.alternateGuide) {
        await expect(body).toHaveAttribute("open", "");
        await expect(body.locator("#alternate-guide")).toHaveText(topic.title);
      }
      const mainText = normalize(await body.innerText());
      const primaryVersion = topic.source.blogAvailable ? "blog" : "linkedin";
      for (const line of lines(await source(topic.key, primaryVersion))) {
        expect(mainText, `Missing original ${primaryVersion} text: ${line}`).toContain(line);
      }
      if (hasShortVersion) {
        await page.getByText("Read the short version", { exact: true }).click();
        const shortText = normalize(await page.locator(shortVersion).innerText());
        for (const line of lines(await source(topic.key, "linkedin"))) {
          expect(shortText, `Missing original LinkedIn text: ${line}`).toContain(line);
        }
      } else if (!topic.alternateGuide) {
        await expect(page.locator(shortVersion)).toHaveCount(0);
      }
    } finally {
      await context.close();
    }
  });

  test(`${topic.key}: source images load, headings resolve, and hydration stays clean`, async ({ page, request }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    await page.goto(path, { waitUntil: "networkidle" });
    const blocks = [
      ...articleBlocks(post),
      ...(post.shortVersion?.blocks ?? []),
      ...(post.shortVersion?.sections ?? []).flatMap((section) => section.blocks),
      ...(post.alternateGuide ? articleBlocks(post.alternateGuide) : []),
    ];
    if (post.alternateGuide && !topic.alternateGuide) await page.locator(`${alternate} summary`).click();
    const expectedImages = [post.image, post.alternateGuide?.image, ...blocks.filter((block) => block.type === "image").map((block) => block.image)].filter(Boolean);
    const images = page.locator(".article-image img, .article-visual img");
    await expect(images).toHaveCount(expectedImages.length);
    for (const image of expectedImages) {
      const response = await request.get(image.src);
      expect(response.status()).toBe(200);
      const data = await response.body();
      if (image.src.endsWith(".png")) {
        expect(response.headers()["content-type"]).toContain("image/png");
        expect(data.subarray(1, 4).toString()).toBe("PNG");
      } else {
        expect(response.headers()["content-type"]).toContain("image/webp");
        expect(data.subarray(0, 4).toString()).toBe("RIFF");
        expect(data.subarray(8, 12).toString()).toBe("WEBP");
      }
    }
    expect(await images.evaluateAll(async (elements) => {
      await Promise.all(elements.map((element) => { element.loading = "eager"; return element.decode(); }));
      return elements.every((element) => element.naturalWidth > 0 && element.alt.length > 0);
    })).toBe(true);
    for (const href of await page.locator(".article-aside ol a").evaluateAll((links) => links.map((link) => link.getAttribute("href")))) {
      await expect(page.locator(href)).toHaveCount(1);
    }
    for (const link of blocks.flatMap((block) => [block.link, ...(block.runs ?? [])]).filter((link) => link?.url)) {
      const matches = page.locator("article").getByRole("link", { name: link.text, exact: true }).filter({ visible: true });
      const hrefs = await matches.evaluateAll((elements) => elements.map((element) => element.getAttribute("href")));
      expect(hrefs).toContain(link.url);
      if (link.download) {
        const response = await request.get(link.url);
        expect(response.ok()).toBe(true);
        expect(response.headers()["content-type"]).toContain("text/csv");
      }
    }
    expect(errors).toEqual([]);
  });

  test(`${topic.key}: tables, images, and expanded short copy fit mobile and desktop`, async ({ page }) => {
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      if (hasShortVersion) {
        await page.getByText("Read the short version", { exact: true }).click();
        await expect(page.locator(shortVersion)).toHaveAttribute("open", "");
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Page overflows at ${width}px`).toBe(true);
    }
  });
}

test("the editable requirements checklist downloads from the article", async ({ page }) => {
  await page.goto("/blog/software-development-requirements-checklist-for-business-owners");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download the editable checklist (CSV)" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("software-development-requirements-checklist.csv");
  const csv = await readFile(await file.path(), "utf8");
  expect(csv.split("\n").filter(Boolean)).toHaveLength(11);
  expect(csv).toContain("Question to answer,What a useful answer contains,Our answer");
  expect(csv).toContain("What would convince us it works?");
});

test("social packs use writer copy and stay within LinkedIn and X limits", async () => {
  expect(batches.map((batch) => batch.length)).toEqual([6, 7, 4, 8, 2]);
  expect(new Set(topics.map(({ slug }) => slug)).size).toBe(topics.length - 1);
  const alternateGuide = topics.filter((topic) => topic.alternateGuide);
  expect(alternateGuide).toHaveLength(1);
  expect(topics.filter(({ slug }) => slug === alternateGuide[0].slug)).toHaveLength(2);
  for (const topic of topics) {
    const post = getPost(topic.slug);
    const version = topic.source.blog === topic.source.linkedin ? "blog" : "linkedin";
    const original = normalize((await source(topic.key, version))
      .replace("Before comparing prices, I’d ask", "Before comparing prices, we’d ask")
      .replace("I’ll help you", "We’ll help you")
      .replace("I’d start the decision", "We’d start the decision"));
    for (const [platform, copy] of [["linkedin", topic.linkedinPost], ["x", topic.xPost]]) {
      const hashtags = topic.hashtags[platform];
      expect(hashtags).toHaveLength(platform === "linkedin" ? 5 : 2);
      expect(new Set(hashtags).size).toBe(hashtags.length);
      for (const hashtag of hashtags) expect(hashtag).toMatch(/^#[A-Za-z][A-Za-z0-9]*$/u);
      const hashtagLine = hashtags.join(" ");
      expect(copy.endsWith(`\n\n${hashtagLine}`)).toBe(true);
      expect(copy).toContain(topic.url);
      for (const paragraph of copy.split("\n\n")) {
        if (paragraph === hashtagLine) continue;
        if (/^Read the (full )?article:/u.test(paragraph) || paragraph.startsWith("https://")) continue;
        if (paragraph === post.title || paragraph === post.shortVersion?.title) continue;
        expect(original, `Copy not found in source for ${topic.key}: ${paragraph}`).toContain(normalize(paragraph));
      }
    }
    expect([...topic.linkedinPost].length).toBeLessThanOrEqual(3000);
    expect(topic.linkedinCharacters).toBe([...topic.linkedinPost].length);
    const weightedLength = topic.xPost.replace(/https:\/\/\S+/gu, "x".repeat(23)).length;
    expect(weightedLength).toBeLessThanOrEqual(280);
    expect(topic.xWeightedCharacters).toBe(weightedLength);
  }
  expect(topics.find((topic) => topic.key === "mobile-app-cost").source.blogAvailable).toBe(false);
});
