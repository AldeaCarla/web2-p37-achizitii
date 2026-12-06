import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { test } from "node:test";

const fixtureEnv = {
  PATH: process.env.PATH,
  SMOKE_DEMO_EMAIL: "demo@example.test",
  SMOKE_DEMO_PASSWORD: "fixture-only",
};

test("smoke requires demo credentials before contacting the deployment", () => {
  const result = spawnSync("bash", ["scripts/smoke.sh", "https://demo.example.test"], {
    env: { PATH: process.env.PATH },
    encoding: "utf8",
  });

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Supply SMOKE_DEMO_EMAIL/);
});

test("smoke rejects a non-HTTPS target", () => {
  const result = spawnSync("bash", ["scripts/smoke.sh", "http://demo.example.test"], {
    env: fixtureEnv,
    encoding: "utf8",
  });

  assert.equal(result.status, 2);
  assert.match(result.stderr, /HTTPS origin/);
});
