import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = new URL("../", import.meta.url);
const output = new URL("public/images/social/", root);
const font = (await readFile(new URL("public/fonts/manrope-latin-variable.woff2", root))).toString("base64");
const logo = (await readFile(new URL("public/brand/eldotz-logo.svg", root), "utf8"))
  .replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title>.*?<\/title>/, "");
await mkdir(output, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
    : { channel: "chrome" }),
});
try {
  for (const topic of ["saas", "development-team"]) {
    const saas = topic === "saas";
    const title = saas ? "How to Build a SaaS Product from Scratch" : "In-House vs Outsourced Software Development";
    const alt = saas
      ? "Start with the work people repeat. The first release should prove demand, scope, limits, and evidence of repeat use."
      : "What kind of work lies ahead? Recurring product decisions: consider in-house. A defined release with a clear test: consider outsourcing. An internal team with a skills gap: consider a hybrid team.";
    for (const platform of ["linkedin", "x"]) {
      const isX = platform === "x";
      const height = isX ? 600 : 630;
      const footer = height - 113;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${height}" viewBox="0 0 1200 ${height}" role="img" aria-labelledby="social-title social-description">
<title id="social-title">${title}</title><desc id="social-description">${alt}</desc>
<defs>
  <style>@font-face{font-family:Manrope;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:400 800}text{font-family:Manrope,Arial,sans-serif}</style>
  <radialGradient id="glow"><stop stop-color="${saas ? "#536d4e" : "#795343"}" stop-opacity=".35"/><stop offset="1" stop-color="#101211" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#eeefe9" stroke-opacity=".035"/></pattern>
</defs>
<rect width="1200" height="${height}" fill="#101211"/>
<ellipse cx="950" cy="300" rx="420" ry="350" fill="url(#glow)"/>
<rect x="600" y="120" width="600" height="${height - 120}" fill="url(#grid)"/>
<g transform="translate(54 31) scale(.86)">${logo}</g>
<circle cx="930" cy="60" r="3" fill="#ff9d7c"/>
<text x="1146" y="64" text-anchor="end" fill="#afb4a7" font-size="10" letter-spacing="2">ELDOTZ NOTES / ${saas ? "03" : "04"}</text>
<path d="M54 111H1146" stroke="#eeefe9" stroke-opacity=".15"/>
${saas ? `
<text x="54" y="165" fill="#afb4a7" font-size="10" font-weight="600" letter-spacing="1.4">HOW TO BUILD A SAAS PRODUCT FROM SCRATCH</text>
${isX ? `
<text x="50" y="239" fill="#eeefe9" font-size="57" font-weight="600" letter-spacing="-2.6">Start with the</text>
<text x="50" y="305" fill="#eeefe9" font-size="57" font-weight="600" letter-spacing="-2.6">work people</text>
<text x="50" y="371" fill="#ff9d7c" font-size="64" font-weight="600" letter-spacing="-2.8">repeat.</text>
<text x="54" y="426" fill="#bdc2b5" font-size="18">What should the first release prove?</text>` : `
<text x="50" y="239" fill="#eeefe9" font-size="58" font-weight="600" letter-spacing="-2.7">How to build</text>
<text x="50" y="307" fill="#eeefe9" font-size="58" font-weight="600" letter-spacing="-2.7">a SaaS product</text>
<text x="50" y="375" fill="#ff9d7c" font-size="58" font-weight="600" letter-spacing="-2.7">from scratch.</text>
<text x="54" y="431" fill="#bdc2b5" font-size="18">Start with the work people repeat.</text>`}
<g transform="translate(0 ${isX ? -12 : 0})">
  ${[["Demand", "Who will pay?"], ["Scope", "Which task comes first?"], ["Limits", "What could block delivery?"], ["Evidence", "Will users return?"]].map(([label, question], index) => {
    const y = 158 + index * 79;
    const accent = index === 3;
    return `<rect x="650" y="${y}" width="496" height="69" rx="12" fill="${accent ? "#ff9d7c" : "#1c211d"}" stroke="${accent ? "#ff9d7c" : "#b9d9a9"}" stroke-opacity="${accent ? "1" : ".3"}"/>
    <text x="676" y="${y + 28}" fill="${accent ? "#101211" : "#eeefe9"}" font-size="23" font-weight="${accent ? "700" : "600"}" letter-spacing="-.5">${label}</text>
    <text x="676" y="${y + 53}" fill="${accent ? "#5e3326" : "#bdc8b3"}" font-size="17">${question}</text>
    <text x="1117" y="${y + 31}" text-anchor="end" fill="${accent ? "#5e3326" : "#819178"}" font-size="11">0${index + 1}</text>`;
  }).join("")}
</g>` : `
<text x="54" y="165" fill="#afb4a7" font-size="10" font-weight="600" letter-spacing="1.25">IN-HOUSE VS OUTSOURCED SOFTWARE DEVELOPMENT</text>
${isX ? `
<text x="50" y="239" fill="#eeefe9" font-size="57" font-weight="600" letter-spacing="-2.6">Who will own</text>
<text x="50" y="305" fill="#eeefe9" font-size="57" font-weight="600" letter-spacing="-2.6">the work after</text>
<text x="50" y="371" fill="#ff9d7c" font-size="64" font-weight="600" letter-spacing="-2.8">launch?</text>
<text x="54" y="426" fill="#bdc2b5" font-size="18">What shapes the development decision</text>` : `
<text x="50" y="239" fill="#eeefe9" font-size="58" font-weight="600" letter-spacing="-2.7">In-house vs</text>
<text x="50" y="307" fill="#eeefe9" font-size="58" font-weight="600" letter-spacing="-2.7">outsourced</text>
<text x="50" y="375" fill="#ff9d7c" font-size="58" font-weight="600" letter-spacing="-2.7">development.</text>
<text x="54" y="431" fill="#bdc2b5" font-size="18">Who will own the work after launch?</text>`}
<g transform="translate(0 ${isX ? -12 : 0})">
  <text x="650" y="159" fill="#bdc2b5" font-size="19">What kind of work lies ahead?</text>
  ${[["In-house", "Recurring product decisions", "#1c211d", "#eeefe9", "#bdc8b3"], ["Outsourced", "A defined release with a clear test", "#eeefe9", "#101211", "#50594c"], ["Hybrid", "An internal team with a skills gap", "#ff9d7c", "#101211", "#5e3326"]].map(([label, description, fill, ink, muted], index) => {
    const y = 185 + index * 94;
    return `<rect x="650" y="${y}" width="496" height="82" rx="12" fill="${fill}" stroke="#b9d9a9" stroke-opacity="${index ? "0" : ".3"}"/>
    <text x="676" y="${y + 33}" fill="${ink}" font-size="25" font-weight="600" letter-spacing="-.6">${label}</text>
    <text x="676" y="${y + 61}" fill="${muted}" font-size="17">${description}</text>`;
  }).join("")}
</g>`}
<path d="M54 ${footer - 18}H1146" stroke="#eeefe9" stroke-opacity=".15"/>
<rect x="54" y="${footer + 6}" width="248" height="51" rx="26" fill="#eeefe9"/>
<text x="78" y="${footer + 38}" fill="#101211" font-size="15" font-weight="700">Read the field guide</text>
<path d="M265 ${footer + 38}l12-12m-12 0h12v12" fill="none" stroke="#101211" stroke-width="1.5"/>
<text x="1146" y="${footer + 40}" text-anchor="end" fill="#bdc2b5" font-size="17">eldotz.com <tspan fill="#ff9d7c" dx="10">↗</tspan></text>
</svg>`;
      const name = `${topic}-${platform}`;
      const svgURL = new URL(`${name}.svg`, output);
      await writeFile(svgURL, svg);
      const page = await browser.newPage({ viewport: { width: 1200, height }, deviceScaleFactor: 1 });
      await page.goto(`file://${fileURLToPath(svgURL)}`);
      await page.evaluate(() => document.fonts.ready);
      if (!await page.evaluate(() => document.fonts.check("600 58px Manrope"))) throw new Error("Brand font failed to load");
      await page.screenshot({ path: fileURLToPath(new URL(`${name}.png`, output)) });
      await page.close();
      console.log(`${name}.png: 1200 × ${height}`);
    }
  }
} finally {
  await browser.close();
}
