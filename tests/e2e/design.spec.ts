import { expect, test } from "@playwright/test";

test("theme override persists across navigation and reload", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Temă").selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("link", { name: "Autentificare" }).click();
  await page.reload();
  await expect(page.getByLabel("Temă")).toHaveValue("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("Temă").selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("login supports keyboard focus, password visibility and loading feedback", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("link", { name: /Înapoi la pagina principală/ })).toBeVisible();
  await expect(page.locator("form")).toHaveAttribute("method", "post");
  const email = page.getByLabel("Adresă de e-mail");
  const password = page.getByLabel("Parolă", { exact: true });
  await email.focus();
  await expect(email).toBeFocused();
  await expect(email).toHaveCSS("outline-width", "3px");
  await page.getByRole("button", { name: "Afișează parola" }).focus();
  await page.keyboard.press("Enter");
  await expect(password).toHaveAttribute("type", "text");
  await page.keyboard.press("Enter");
  await expect(password).toHaveAttribute("type", "password");

  let release!: () => void;
  const wait = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/api/auth/sign-in/email", async (route) => {
    await wait;
    await route.fulfill({ status: 401, json: { message: "Invalid credentials" } });
  });
  await email.fill("fixture@example.test");
  await password.fill("invalid-fixture-password");
  await page.getByRole("button", { name: "Intră în cont" }).click();
  await expect(page.getByRole("status")).toBeVisible();
  await expect(page.getByRole("button", { name: "Se verifică…" })).toBeDisabled();
  release();
  await expect(page.getByRole("alert")).toBeVisible();
});
