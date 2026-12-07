import { expect, test } from "@playwright/test";

const origin = "https://eldotz.com";
const appId = "1:573875625182:web:2b5c0fcfeae9d55b60364f";
const measurementId = "G-Q2DYJ2PSK7";
const article = "/blog/mobile-app-development-cost-guide";

async function tagCommands(page, command) {
  return page.evaluate(
    (name) => Array.from(window.dataLayer ?? [], (entry) => Array.from(entry))
      .filter(([type]) => type === name),
    command,
  );
}

test("Firebase loads only after consent and counts home and blog visits", async ({ page, request, baseURL }) => {
  // Serve the built site on its production origin without contacting the live site or Google.
  await page.route(`${origin}/**`, async (route) => {
    const url = new URL(route.request().url());
    await route.fulfill({ response: await request.get(`${baseURL}${url.pathname}${url.search}`) });
  });
  const requests = [];
  await page.route(/^https:\/\/(firebase\.googleapis\.com|firebaseinstallations\.googleapis\.com|www\.googletagmanager\.com)\//, async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    requests.push(url.href);
    const headers = {
      "access-control-allow-origin": origin,
      "access-control-allow-headers": "*",
      "access-control-allow-methods": "GET, POST, OPTIONS",
    };
    if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
    if (url.hostname === "firebase.googleapis.com") {
      return route.fulfill({ headers, json: { appId, measurementId } });
    }
    if (url.hostname === "firebaseinstallations.googleapis.com") {
      return route.fulfill({ headers, json: {
        fid: req.postDataJSON().fid,
        refreshToken: "test-refresh-token",
        authToken: { token: "test-token", expiresIn: "3600s" },
      } });
    }
    return route.fulfill({ contentType: "application/javascript", body: "" });
  });

  await page.goto(`${origin}/?private=not-reported#main`);
  const prompt = page.getByRole("complementary", { name: "Optional analytics" });
  await expect(prompt).toBeVisible();
  expect(requests).toHaveLength(0);
  await prompt.getByRole("button", { name: "Allow analytics" }).click();
  await expect(prompt).toHaveCount(0);
  await expect.poll(() => tagCommands(page, "event")).toEqual([["event", "page_view", { send_to: measurementId }]]);
  expect(await tagCommands(page, "config")).toEqual([
    ["config", measurementId, expect.objectContaining({ page_location: `${origin}/`, send_page_view: false })],
  ]);
  expect(await tagCommands(page, "consent")).toEqual([
    ["consent", "default", expect.objectContaining({ analytics_storage: "granted", ad_storage: "denied" })],
  ]);

  await page.goto(`${origin}${article}?private=not-reported`);
  await expect(prompt).toHaveCount(0);
  await expect.poll(() => tagCommands(page, "event")).toHaveLength(1);
  expect(await tagCommands(page, "config")).toEqual([
    ["config", measurementId, expect.objectContaining({ page_location: `${origin}${article}` })],
  ]);
  await page.getByRole("button", { name: "Privacy notice" }).click();
  const dialog = page.getByRole("dialog", { name: "Privacy notice" });
  await dialog.getByRole("button", { name: "Decline analytics" }).click();
  await expect(dialog.getByRole("status")).toHaveText("Analytics preference: declined.");
  expect(await page.evaluate((key) => window[key], `ga-disable-${measurementId}`)).toBe(true);
  const requestCount = requests.length;
  await page.reload();
  await page.getByRole("button", { name: "Privacy notice" }).click();
  await expect(dialog.getByRole("status")).toHaveText("Analytics preference: declined.");
  expect(requests).toHaveLength(requestCount);
  expect(await tagCommands(page, "event")).toHaveLength(0);
});

test("local builds do not start analytics even with a saved opt-in", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("eldotz-analytics", "allow"));
  await page.goto("/");
  await page.getByRole("button", { name: "Privacy notice" }).click();
  await expect(page.getByRole("dialog", { name: "Privacy notice" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Allow analytics" })).toHaveCount(0);
  expect(await tagCommands(page, "config")).toHaveLength(0);
});
