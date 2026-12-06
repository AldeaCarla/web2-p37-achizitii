import { expect, test } from "@playwright/test";

test("public HTML returns a restrictive CSP", async ({ request }) => {
  const response = await request.get("/login");
  expect(response.ok()).toBe(true);
  const csp = response.headers()["content-security-policy"];
  expect(csp).toMatch(/(?:^|;)\s*frame-ancestors 'none'(?:;|$)/);
  expect(csp).toMatch(/(?:^|;)\s*object-src 'none'(?:;|$)/);
  expect(response.headers()["access-control-allow-origin"]).not.toBe("*");
});

test("login rejects a cross-origin request without setting a session cookie", async ({ request }) => {
  const response = await request.post("/api/auth/sign-in/email", {
    headers: { origin: "https://untrusted.example" },
    data: { email: "fixture@example.test", password: "invalid-login-test-only" },
  });
  expect(response.status()).toBe(403);
  expect(response.headers()["set-cookie"]).toBeUndefined();
});

test("login rejects malformed input with a client error", async ({ request, baseURL }) => {
  const response = await request.post("/api/auth/sign-in/email", {
    headers: { origin: new URL(baseURL!).origin },
    data: { email: 123 },
  });
  expect(response.status()).toBe(400);
  expect(response.headers()["content-type"]).toContain("application/json");
  expect(response.headers()["set-cookie"]).toBeUndefined();
});

test("invalid credentials do not authenticate the browser", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("textbox", { name: "Adresă de e-mail" }).fill("invalid@example.test");
  await page.getByLabel("Parolă", { exact: true }).fill("invalid-login-test-only");
  await page.getByRole("button", { name: "Intră în cont" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  expect((await page.request.get("/api/session")).status()).toBe(401);
});

test("failed login attempts are rate limited even when forwarding headers vary", async ({ request, baseURL }) => {
  const email = `limit-${crypto.randomUUID()}@example.test`;
  const origin = new URL(baseURL!).origin;
  for (let attempt = 1; attempt <= 6; attempt++) {
    const response = await request.post("/api/auth/sign-in/email", {
      headers: { origin, "x-forwarded-for": `192.0.2.${attempt}` },
      data: { email, password: "invalid-login-test-only" },
    });
    expect(response.status()).toBe(attempt === 6 ? 429 : 401);
  }
});

test("public signup cannot create accounts or assign roles", async ({ request, baseURL }) => {
  const response = await request.post("/api/auth/sign-up/email", {
    headers: { origin: new URL(baseURL!).origin },
    data: { email: "fixture@example.test", name: "Fixture", password: "invalid-login-test-only", role: "ADMIN" },
  });
  expect(response.status()).toBe(403);
  expect(response.headers()["set-cookie"]).toBeUndefined();
});
