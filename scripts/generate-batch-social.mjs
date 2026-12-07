import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = new URL("../", import.meta.url);
const batch = process.argv[2] ?? "05-10";
if (!/^\d{2}-\d{2}$/.test(batch)) throw new Error("Expected a batch range, e.g. 11-17");
const topics = JSON.parse(await readFile(new URL(`docs/social/batch-${batch}.json`, root), "utf8"));
const output = new URL("public/images/social/", root);
const font = (await readFile(new URL("public/fonts/manrope-latin-variable.woff2", root))).toString("base64");
const logo = (await readFile(new URL("public/brand/eldotz-logo.svg", root), "utf8"))
  .replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title>.*?<\/title>/, "");
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
    : { channel: "chrome" }),
});
try {
  for (const topic of topics) {
    const artwork = topic.cover && (await readFile(new URL(`public${topic.cover.src}`, root))).toString("base64");
    const alt = topic.cover?.alt ?? topic.highlights.join(" · ");
    for (const platform of ["linkedin", "x"]) {
      const height = platform === "x" ? 600 : 630;
      const footer = height - 113;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${height}" viewBox="0 0 1200 ${height}" role="img" aria-labelledby="title description">
<title id="title">${escape(topic.title)}</title>
<desc id="description">${escape(alt)}</desc>
<defs>
<style>@font-face{font-family:Manrope;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:400 800}text{font-family:Manrope,Arial,sans-serif}</style>
<radialGradient id="glow"><stop stop-color="#765244" stop-opacity=".3"/><stop offset="1" stop-color="#101211" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="${height}" fill="#101211"/>
<ellipse cx="940" cy="310" rx="400" ry="340" fill="url(#glow)"/>
<g transform="translate(54 31) scale(.86)">${logo}</g>
<circle cx="930" cy="60" r="3" fill="#ff9d7c"/>
<text x="1146" y="64" text-anchor="end" fill="#afb4a7" font-size="10" letter-spacing="2">ELDOTZ NOTES / ${String(topic.number).padStart(2, "0")}</text>
<path d="M54 111H1146" stroke="#eeefe9" stroke-opacity=".15"/>
<text x="54" y="167" fill="#afb4a7" font-size="11" letter-spacing="1.6">TECHNOLOGY / PRODUCTS / BUSINESS</text>
${topic.headline.map((line, i) => `<text x="50" y="${239 + i * 68}" fill="${i === 2 ? "#ff9d7c" : "#eeefe9"}" font-size="${topic.headlineFont}" font-weight="600" letter-spacing="-2.3">${escape(line)}</text>`).join("\n")}
<text x="54" y="434" fill="#b4bcad" font-size="17">${topic.source.blogAvailable ? "Read the full article" : "Read the article"} at eldotz.com</text>
<rect x="630" y="142" width="516" height="${height - 300}" rx="12" fill="#1a1d19" stroke="#a3ad94" stroke-opacity=".2"/>
${artwork
  ? `<image x="642" y="150" width="492" height="${height - 316}" preserveAspectRatio="xMidYMid meet" href="data:image/webp;base64,${artwork}"/>`
  : topic.highlights.map((line, i) => `<g transform="translate(662 ${164 + i * 63})">
<rect width="452" height="54" rx="9" fill="#202520" stroke="#a3ad94" stroke-opacity=".22"/>
<text x="19" y="34" fill="#ff9d7c" font-size="14" font-weight="700">0${i + 1}</text>
<text x="62" y="35" fill="#eeefe9" font-size="22" font-weight="600">${escape(line)}</text>
</g>`).join("\n")}
<path d="M54 ${footer - 18}H1146" stroke="#eeefe9" stroke-opacity=".15"/>
<rect x="54" y="${footer + 6}" width="248" height="51" rx="26" fill="#eeefe9"/>
<text x="78" y="${footer + 38}" fill="#101211" font-size="15" font-weight="700">Read the article</text>
<path d="M265 ${footer + 38}l12-12m-12 0h12v12" fill="none" stroke="#101211" stroke-width="1.5"/>
<text x="1146" y="${footer + 40}" text-anchor="end" fill="#bdc2b5" font-size="17">eldotz.com <tspan fill="#ff9d7c" dx="10">↗</tspan></text>
</svg>`;
      const name = `${topic.key}-${platform}`;
      const svgURL = new URL(`${name}.svg`, output);
      await writeFile(svgURL, svg);
      const page = await browser.newPage({ viewport: { width: 1200, height }, deviceScaleFactor: 1 });
      await page.goto(`file://${fileURLToPath(svgURL)}`);
      await page.evaluate(() => document.fonts.ready);
      if (!await page.evaluate(() => document.fonts.check("600 52px Manrope"))) throw new Error("Brand font failed to load");
      await page.screenshot({ path: fileURLToPath(new URL(`${name}.png`, output)) });
      await page.close();
      console.log(`${name}.png: 1200 × ${height}${artwork ? ", supplied artwork retained without cropping" : ""}`);
    }
  }
} finally {
  await browser.close();
}
