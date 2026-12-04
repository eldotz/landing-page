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
  for (const platform of ["linkedin", "x"]) {
    const isX = platform === "x";
    const height = isX ? 600 : 630;
    const footer = height - 113;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${height}" viewBox="0 0 1200 ${height}" role="img" aria-labelledby="social-title social-description">
<title id="social-title">${isX ? "Counting screens tells you surprisingly little about cost." : "What Determines the Cost of Custom Software?"}</title>
<desc id="social-description">Eldotz custom software cost guide. To the customer, both versions have a Cancel booking button. To the founder paying for the build, they’re two different estimates. Staff-managed refunds use the payment provider’s dashboard; automated refunds send a request and record the response.</desc>
<defs>
  <style>@font-face{font-family:Manrope;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:400 800}text{font-family:Manrope,Arial,sans-serif}</style>
  <radialGradient id="glow"><stop stop-color="#634638" stop-opacity=".4"/><stop offset="1" stop-color="#101211" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#eeefe9" stroke-opacity=".035"/></pattern>
</defs>
<rect width="1200" height="${height}" fill="#101211"/>
<ellipse cx="950" cy="300" rx="420" ry="350" fill="url(#glow)"/>
<rect x="600" y="120" width="600" height="${height - 120}" fill="url(#grid)"/>
<g transform="translate(54 31) scale(.86)">${logo}</g>
<circle cx="930" cy="60" r="3" fill="#ff9d7c"/>
<text x="1146" y="64" text-anchor="end" fill="#afb4a7" font-size="10" letter-spacing="2">ELDOTZ NOTES / 02</text>
<path d="M54 111H1146" stroke="#eeefe9" stroke-opacity=".15"/>
${isX ? `
<text x="54" y="163" fill="#afb4a7" font-size="11" font-weight="600" letter-spacing="1.4">HOW MUCH DOES CUSTOM SOFTWARE COST?</text>
<text x="50" y="235" fill="#eeefe9" font-size="51" font-weight="600" letter-spacing="-2.2">Counting screens</text>
<text x="50" y="294" fill="#eeefe9" font-size="46" font-weight="600" letter-spacing="-2">tells you surprisingly</text>
<text x="50" y="356" fill="#ff9d7c" font-size="51" font-weight="600" letter-spacing="-2.2">little about cost.</text>
<text x="54" y="408" fill="#bdc2b5" font-size="17">One customer action,</text>
<text x="54" y="434" fill="#bdc2b5" font-size="17">different work behind the scenes.</text>` : `
<text x="54" y="165" fill="#afb4a7" font-size="11" font-weight="600" letter-spacing="1.7">HOW MUCH DOES CUSTOM SOFTWARE COST?</text>
<text x="50" y="239" fill="#eeefe9" font-size="54" font-weight="600" letter-spacing="-2.6">What determines</text>
<text x="50" y="303" fill="#eeefe9" font-size="54" font-weight="600" letter-spacing="-2.6">the cost of</text>
<text x="50" y="367" fill="#ff9d7c" font-size="54" font-weight="600" letter-spacing="-2.6">custom software?</text>
<text x="54" y="420" fill="#bdc2b5" font-size="18">Counting screens tells you</text>
<text x="54" y="447" fill="#bdc2b5" font-size="18">surprisingly little about cost.</text>`}
<g transform="translate(0 ${isX ? -10 : 0})">
  <rect x="650" y="155" width="496" height="58" rx="29" fill="#eeefe9"/>
  <g transform="translate(688 173)" fill="none" stroke="#101211" stroke-width="1.6" stroke-linecap="round">
    <rect x="0" y="0" width="22" height="22" rx="4"/>
    <path d="M0 7h22M6-3v6m10-6v6M8 12l6 6m0-6-6 6"/>
  </g>
  <text x="917" y="193" text-anchor="middle" fill="#101211" font-size="22" font-weight="700">Cancel booking</text>
  <path d="M898 213v14H626v184m0-118h24m-24 118h24" fill="none" stroke="#bd9982" stroke-opacity=".75" stroke-width="1.5"/>
  <circle cx="626" cy="293" r="3" fill="#ff9d7c"/>
  <circle cx="626" cy="411" r="3" fill="#ff9d7c"/>
  <rect x="650" y="245" width="496" height="96" rx="13" fill="#1c211d" stroke="#b9d9a9" stroke-opacity=".4"/>
  <text x="676" y="281" fill="#eeefe9" font-size="25" font-weight="600" letter-spacing="-.6">Staff-managed refund</text>
  <text x="676" y="315" fill="#bdc8b3" font-size="17">Staff use the payment provider’s dashboard.</text>
  <rect x="650" y="361" width="496" height="100" rx="13" fill="#ff9d7c"/>
  <text x="676" y="395" fill="#101211" font-size="25" font-weight="700" letter-spacing="-.6">Automated refund</text>
  <text x="676" y="423" fill="#5e3326" font-size="16">The software sends a refund request</text>
  <text x="676" y="446" fill="#5e3326" font-size="16">and records the response.</text>
</g>
<path d="M54 ${footer - 18}H1146" stroke="#eeefe9" stroke-opacity=".15"/>
<rect x="54" y="${footer + 6}" width="248" height="51" rx="26" fill="#eeefe9"/>
<text x="78" y="${footer + 38}" fill="#101211" font-size="15" font-weight="700">Read the field guide</text>
<path d="M265 ${footer + 38}l12-12m-12 0h12v12" fill="none" stroke="#101211" stroke-width="1.5"/>
<text x="1146" y="${footer + 40}" text-anchor="end" fill="#bdc2b5" font-size="17">eldotz.com <tspan fill="#ff9d7c" dx="10">↗</tspan></text>
</svg>`;
    const name = `custom-software-cost-${platform}`;
    const svgURL = new URL(`${name}.svg`, output);
    await writeFile(svgURL, svg);
    const page = await browser.newPage({ viewport: { width: 1200, height }, deviceScaleFactor: 1 });
    await page.goto(`file://${fileURLToPath(svgURL)}`);
    await page.evaluate(() => document.fonts.ready);
    if (!await page.evaluate(() => document.fonts.check("600 54px Manrope"))) throw new Error("Brand font failed to load");
    await page.screenshot({ path: fileURLToPath(new URL(`${name}.png`, output)) });
    await page.close();
    console.log(`${name}.png: 1200 × ${height}`);
  }
} finally {
  await browser.close();
}
