import { test } from "node:test";
import assert from "node:assert/strict";
import { runtimeConfig } from "../../lib/runtime.ts";

const env = {
  DATABASE_URL: "postgresql://test@localhost/test",
  BETTER_AUTH_URL: "https://demo.example.test",
  BETTER_AUTH_SECRET: "test-only-config-value".repeat(2),
};

test("runtime refuses to start without an authentication secret", () => {
  assert.throws(() => runtimeConfig({ ...env, BETTER_AUTH_SECRET: "" }), /BETTER_AUTH_SECRET/);
});

test("secure cookies are selected for HTTPS, with HTTP limited to loopback", () => {
  assert.equal(runtimeConfig(env).secure, true);
  assert.throws(() => runtimeConfig({ ...env, BETTER_AUTH_URL: "http://demo.example.test" }), /HTTPS/);
  assert.equal(runtimeConfig({ ...env, BETTER_AUTH_URL: "http://127.0.0.1:3100" }).secure, false);
});
