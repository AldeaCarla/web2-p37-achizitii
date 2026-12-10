import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { mock } from "node:test";
import { expect, test as base, type APIRequestContext } from "@playwright/test";
import { Client } from "pg";
import { POST } from "../../app/api/auth/[...all]/route";
import { database } from "../../lib/db";

type RateServer = {
  origin: string;
  setTime: (value: number) => void;
};

const test = base.extend<object, { rateServer: RateServer }>({
  rateServer: [async ({}, useRateServer) => {
    const originalDatabase = process.env.DATABASE_URL;
    const originalOrigin = process.env.BETTER_AUTH_URL;
    const url = new URL(originalDatabase ?? "");
    if (!["postgresql:", "postgres:"].includes(url.protocol) ||
        !["127.0.0.1", "localhost", "[::1]"].includes(url.hostname) || url.search) {
      throw new Error("The rate limit fixture requires a local CI PostgreSQL URL without overrides.");
    }

    const name = `p37_rate_${randomUUID().replaceAll("-", "")}`;
    const admin = new Client({ connectionString: url.href });
    await admin.connect();
    let created = false;
    let usedDatabase = false;
    let time = 0;
    const server = createServer((incoming, outgoing) => {
      void (async () => {
        const chunks: Buffer[] = [];
        for await (const chunk of incoming) chunks.push(chunk);
        const headers = new Headers();
        for (const [key, value] of Object.entries(incoming.headers)) {
          if (typeof value === "string") headers.set(key, value);
        }
        const request = new Request(urlForRequest(incoming.url), {
          method: incoming.method,
          headers,
          body: Buffer.concat(chunks).toString("utf8"),
        });

        const clock = mock.method(Date, "now", () => time);
        let response: Response;
        try {
          response = await POST(request);
        } finally {
          clock.mock.restore();
        }
        outgoing.writeHead(response.status, Object.fromEntries(response.headers));
        outgoing.end(Buffer.from(await response.arrayBuffer()));
      })().catch((error: Error) => outgoing.destroy(error));
    });
    let origin = "";
    const urlForRequest = (path?: string) => new URL(path ?? "/", origin);

    try {
      await admin.query(`CREATE DATABASE "${name}"`);
      created = true;
      url.pathname = `/${name}`;
      const databaseURL = url.href;
      execFileSync("npm", ["run", "db:migrate"], {
        env: { ...process.env, DATABASE_URL: databaseURL },
      });
      server.listen(0, "127.0.0.1");
      await once(server, "listening");
      origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
      process.env.DATABASE_URL = databaseURL;
      process.env.BETTER_AUTH_URL = origin;
      usedDatabase = true;

      await useRateServer({ origin, setTime: (value) => { time = value; } });
    } finally {
      try {
        if (server.listening) {
          const closing = once(server, "close");
          server.close();
          await closing;
        }
        if (usedDatabase) {
          const { client, pool } = database();
          await client.$disconnect();
          await pool.end();
        }
        if (created) await admin.query(`DROP DATABASE "${name}"`);
      } finally {
        if (originalDatabase === undefined) delete process.env.DATABASE_URL;
        else process.env.DATABASE_URL = originalDatabase;
        if (originalOrigin === undefined) delete process.env.BETTER_AUTH_URL;
        else process.env.BETTER_AUTH_URL = originalOrigin;
        await admin.end();
      }
    }
  }, { scope: "worker" }],
});

const minute = Date.UTC(2026, 11, 6, 11, 9);
const nextMinute = minute + 60_000;

async function login(request: APIRequestContext, origin: string, email: string, attempt: number) {
  return request.post(`${origin}/api/auth/sign-in/email`, {
    headers: { origin, "x-forwarded-for": `192.0.2.${attempt}` },
    data: { email, password: "invalid-login-test-only" },
  });
}

test("failed login attempts are rate limited even when forwarding headers vary", async ({ request, rateServer }) => {
  const email = `limit-${randomUUID()}@example.test`;
  rateServer.setTime(nextMinute - 1);
  for (let attempt = 1; attempt <= 6; attempt++) {
    const response = await login(request, rateServer.origin, email, attempt);
    expect(response.status()).toBe(attempt === 6 ? 429 : 401);
  }
});

test("the next minute resets and then exhausts the per-account budget again", async ({ request, rateServer }) => {
  const email = `reset-${randomUUID()}@example.test`;
  const boundary = nextMinute + 60_000;
  for (const time of [boundary - 1, boundary]) {
    rateServer.setTime(time);
    for (let attempt = 1; attempt <= 6; attempt++) {
      const response = await login(request, rateServer.origin, email, attempt);
      expect(response.status()).toBe(attempt === 6 ? 429 : 401);
    }
  }
});
