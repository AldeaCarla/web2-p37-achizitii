import { inspect } from "node:util";
import { expect, test } from "@playwright/test";
import { withSafeSmokeErrors } from "./support/smoke-safety";

test("reports Playwright errors without synthetic headers or credentials", async () => {
  const email = "synthetic-smoke@example.test";
  const password = "synthetic-password:+with-escaping";
  const session = "synthetic-session-header-value";
  const authorization = "synthetic-authorization-header-value";
  const setCookie = "synthetic-set-cookie-header-value";
  const encoded = encodeURIComponent(password);
  const basic = Buffer.from(`${email}:${password}`).toString("base64");
  const cause = new Error(`Client action failed. Payload: ${JSON.stringify({ email, password })}`);
  const network = new Error(
    `route.fetch: connection refused\n  cOoKiE: session=${session}\n  Set-Cookie: session=${setCookie}; HttpOnly\n  Authorization: Bearer ${authorization}\nGET /health returned 503`,
    { cause },
  );
  const mismatch = new Error(`URL check failed for ${encoded}\nBasic ${basic}`);
  let reported: unknown;
  try {
    await withSafeSmokeErrors([email, password], async () => {
      throw new AggregateError([network, mismatch], "Smoke test and route handling failed.");
    });
  } catch (error) {
    reported = error;
  }

  expect(reported).toBeInstanceOf(Error);
  const report = inspect(reported, { depth: null });
  const values = [email, password, session, authorization, setCookie, encoded, basic];
  // Report only a count, even if the redaction is broken.
  expect(values.filter((value) => report.includes(value)).length).toBe(0);
  expect(report).toContain("route.fetch: connection refused");
  expect(report).toContain("GET /health returned 503");
  expect(report).toContain("Client action failed");
  expect(report).toContain("URL check failed");
});
