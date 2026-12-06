import { expect, test } from "@playwright/test";

test("homepage identifies P37 and links to login", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Achiziții publice în județul Sibiu" })).toBeVisible();
  await page.getByRole("link", { name: "Autentificare" }).click();
  await expect(page).toHaveURL(/\/login$/);
});

test("protected API rejects an anonymous request", async ({ request }) => {
  const response = await request.get("/api/session");
  expect(response.status()).toBe(401);
});

test("demo account creates a usable session and can sign out", async ({ page, baseURL }) => {
  const email = process.env.SMOKE_DEMO_EMAIL;
  const password = process.env.SMOKE_DEMO_PASSWORD;
  if (!email || !password || !baseURL) {
    throw new Error("Provide demo credentials and the expected origin through the test environment.");
  }

  const expectedOrigin = new URL(baseURL).origin;
  await page.context().route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== expectedOrigin) {
      await route.abort();
      return;
    }

    const response = await route.fetch({ maxRedirects: 0 });
    const location = response.headers().location;
    if (response.status() >= 300 && response.status() < 400 &&
        location && new URL(location, url).origin !== expectedOrigin) {
      await route.abort();
      return;
    }
    await route.fulfill({ response });
  });
  await page.goto("/login");
  expect(new URL(page.url()).origin).toBe(expectedOrigin);
  await page.getByRole("textbox", { name: "Adresă de e-mail" }).fill(email);
  await page.getByLabel("Parolă", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Intră în cont" }).click();
  await expect(page).toHaveURL(/\/cont$/);
  expect((await page.request.get("/api/session")).status()).toBe(200);
  const sessionCookie = (await page.context().cookies()).find((cookie) =>
    cookie.name.endsWith(".session_token"),
  );
  expect(sessionCookie?.httpOnly).toBe(true);
  expect(sessionCookie?.sameSite).toBe("Lax");
  if (expectedOrigin.startsWith("https:")) {
    expect(sessionCookie?.secure).toBe(true);
    expect((await page.request.get("/health")).headers()["strict-transport-security"]).toContain("max-age=");
  }


  await page.getByRole("button", { name: "Deconectare" }).click();
  await expect(page).toHaveURL(/\/login$/);
  expect((await page.request.get("/api/session")).status()).toBe(401);
});
