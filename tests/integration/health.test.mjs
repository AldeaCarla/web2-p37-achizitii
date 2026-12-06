import { test } from "node:test";
import assert from "node:assert/strict";

test("GET /health reports PostgreSQL readiness without cache or diagnostics", async () => {
  const baseURL = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3100";
  const expectedStatus = process.env.TEST_EXPECT_DB_DOWN === "1" ? 503 : 200;
  const response = await fetch(new URL("/health", baseURL), {
    signal: AbortSignal.timeout(15_000),
    redirect: "error",
  });

  assert.equal(response.status, expectedStatus);
  assert.match(response.headers.get("cache-control") ?? "", /\bno-store\b/);
  assert.deepEqual(await response.json(), {
    status: expectedStatus === 200 ? "ok" : "unavailable",
  });
});
