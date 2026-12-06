import { expect, test } from "@playwright/test";
import { withOriginGuard } from "./support/origin-guard";
import { smokeResponse, withSafeSmokeErrors } from "./support/smoke-safety";

const demoCredentials = [process.env.SMOKE_DEMO_EMAIL, process.env.SMOKE_DEMO_PASSWORD];

test("homepage identifies P37 and links to login", async ({ page }) => {
  await withSafeSmokeErrors(demoCredentials, async () => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Achiziții publice în județul Sibiu" })).toBeVisible();
    await page.getByRole("link", { name: "Autentificare" }).click();
    await expect(page).toHaveURL(/\/login$/);
  });
});

test("protected API rejects an anonymous request", async ({ request, baseURL }) => {
  await withSafeSmokeErrors(demoCredentials, async () => {
    const response = await smokeResponse(request, new URL(baseURL!).origin, "/api/session", 401);
    expect(response.status()).toBe(401);
  });
});

test("demo account creates a usable session and can sign out", async ({ page, baseURL }) => {
  await withSafeSmokeErrors(demoCredentials, async () => {
    const [email, password] = demoCredentials;
    if (!email || !password || !baseURL) {
      throw new Error("Provide demo credentials and the expected origin through the test environment.");
    }

    const expectedOrigin = new URL(baseURL).origin;
    await withOriginGuard(page.context(), expectedOrigin, async () => {
      await page.goto("/login");
      expect(new URL(page.url()).origin).toBe(expectedOrigin);
      await page.getByRole("textbox", { name: "Adresă de e-mail" }).fill(email);
      await page.getByLabel("Parolă", { exact: true }).fill(password);
      await page.getByRole("button", { name: "Intră în cont" }).click();
      await expect(page).toHaveURL(/\/cont$/);
      expect((await smokeResponse(page.request, expectedOrigin, "/api/session", 200)).status()).toBe(200);
      const sessionCookie = (await page.context().cookies()).find((cookie) =>
        cookie.name.endsWith(".session_token"),
      );
      expect(sessionCookie?.httpOnly).toBe(true);
      expect(sessionCookie?.sameSite).toBe("Lax");
      if (expectedOrigin.startsWith("https:")) {
        expect(sessionCookie?.secure).toBe(true);
        expect((await smokeResponse(page.request, expectedOrigin, "/health", 200)).headers()["strict-transport-security"]).toContain("max-age=");
      }

      await page.getByRole("button", { name: "Deconectare" }).click();
      await expect(page).toHaveURL(/\/login$/);
      expect((await smokeResponse(page.request, expectedOrigin, "/api/session", 401)).status()).toBe(401);
    });
  });
});
