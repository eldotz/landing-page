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
<title id="social-title">${isX ? "One button can lead to two different builds." : "How Much Does It Cost to Build an MVP?"}</title>
<desc id="social-description">Eldotz MVP pricing guide. One button can lead to two different builds. “We’ve received your order” and “Your stock is reserved” are different customer promises.</desc>
<defs>
  <style>@font-face{font-family:Manrope;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:400 800}text{font-family:Manrope,Arial,sans-serif}</style>
  <radialGradient id="glow"><stop stop-color="#59634a" stop-opacity=".3"/><stop offset="1" stop-color="#101211" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#eeefe9" stroke-opacity=".035"/></pattern>
</defs>
<rect width="1200" height="${height}" fill="#101211"/>
<ellipse cx="940" cy="290" rx="440" ry="370" fill="url(#glow)"/>
<rect x="600" y="120" width="600" height="${height - 120}" fill="url(#grid)"/>
<g transform="translate(54 31) scale(.86)">${logo}</g>
<circle cx="930" cy="60" r="3" fill="#ff9d7c"/>
<text x="1146" y="64" text-anchor="end" fill="#afb4a7" font-size="10" letter-spacing="2">ELDOTZ NOTES / 01</text>
<path d="M54 111H1146" stroke="#eeefe9" stroke-opacity=".15"/>
${isX ? `
<text x="54" y="163" fill="#afb4a7" font-size="11" font-weight="600" letter-spacing="1.3">HOW MUCH DOES IT COST TO BUILD AN MVP?</text>
<text x="50" y="243" fill="#eeefe9" font-size="50" font-weight="600" letter-spacing="-2.3">One button can lead</text>
<text x="50" y="303" fill="#eeefe9" font-size="50" font-weight="600" letter-spacing="-2.3">to two different</text>
<text x="50" y="369" fill="#ff9d7c" font-size="62" font-weight="600" letter-spacing="-2.7">builds.</text>
<text x="54" y="418" fill="#bdc2b5" font-size="19">What are you actually pricing?</text>` : `
<text x="54" y="165" fill="#afb4a7" font-size="11" font-weight="600" letter-spacing="2">WHAT ARE YOU ACTUALLY PRICING?</text>
<text x="50" y="239" fill="#eeefe9" font-size="58" font-weight="600" letter-spacing="-2.8">How much does</text>
<text x="50" y="307" fill="#eeefe9" font-size="58" font-weight="600" letter-spacing="-2.8">it cost to build</text>
<text x="50" y="375" fill="#ff9d7c" font-size="66" font-weight="600" letter-spacing="-3">an MVP?</text>
<text x="54" y="431" fill="#bdc2b5" font-size="17">One button can lead to two different builds.</text>`}
<g transform="translate(0 ${isX ? -10 : 0})">
  <text x="896" y="157" text-anchor="middle" fill="#8f9788" font-size="10" letter-spacing="1.6">ONE BUTTON, TWO DIFFERENT COMMITMENTS</text>
  <rect x="750" y="180" width="292" height="53" rx="27" fill="#eeefe9"/>
  <text x="896" y="214" text-anchor="middle" fill="#101211" font-size="19" font-weight="700">Submit order <tspan dx="12">↗</tspan></text>
  <path d="M896 233v26M764 280v-21h268v21" fill="none" stroke="#a3ad94" stroke-opacity=".65" stroke-width="1.4"/>
  <circle cx="896" cy="259" r="3" fill="#ff9d7c"/>
  <rect x="646" y="280" width="236" height="176" rx="14" fill="#1c211d" stroke="#b9d9a9" stroke-opacity=".33"/>
  <text x="668" y="313" fill="#b9d9a9" font-size="10" font-weight="600" letter-spacing="1.5">STAFF-CONFIRMED</text>
  <text x="668" y="354" fill="#eeefe9" font-size="25" font-weight="600" letter-spacing="-.7">We’ve received</text>
  <text x="668" y="389" fill="#eeefe9" font-size="25" font-weight="600" letter-spacing="-.7">your order.</text>
  <text x="668" y="428" fill="#a9b2a1" font-size="12">Staff check stock and reply.</text>
  <rect x="914" y="280" width="236" height="176" rx="14" fill="#ff9d7c"/>
  <text x="936" y="313" fill="#5e3326" font-size="10" font-weight="700" letter-spacing="1.5">AUTOMATED</text>
  <text x="936" y="354" fill="#101211" font-size="27" font-weight="700" letter-spacing="-.7">Your stock</text>
  <text x="936" y="389" fill="#101211" font-size="27" font-weight="700" letter-spacing="-.7">is reserved.</text>
  <text x="936" y="423" fill="#5e3326" font-size="12">The system checks</text>
  <text x="936" y="441" fill="#5e3326" font-size="12">and reserves stock.</text>
</g>
<path d="M54 ${footer - 18}H1146" stroke="#eeefe9" stroke-opacity=".15"/>
<rect x="54" y="${footer + 6}" width="248" height="51" rx="26" fill="#eeefe9"/>
<text x="78" y="${footer + 38}" fill="#101211" font-size="15" font-weight="700">Read the field guide</text>
<path d="M265 ${footer + 38}l12-12m-12 0h12v12" fill="none" stroke="#101211" stroke-width="1.5"/>
<text x="1146" y="${footer + 40}" text-anchor="end" fill="#bdc2b5" font-size="17">eldotz.com <tspan fill="#ff9d7c" dx="10">↗</tspan></text>
</svg>`;
    const name = `mvp-cost-${platform}`;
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
} finally {
  await browser.close();
}
