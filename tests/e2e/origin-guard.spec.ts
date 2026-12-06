import { once } from "node:events";
import { createServer, type RequestListener } from "node:http";
import type { AddressInfo } from "node:net";
import { setImmediate } from "node:timers/promises";
import { expect, test } from "@playwright/test";
import { withOriginGuard } from "./support/origin-guard";
import { smokeResponse } from "./support/smoke-safety";

async function serve(handler: RequestListener) {
  const server = createServer(handler);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return {
    origin: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
    async close() {
      server.closeAllConnections();
      await new Promise<void>((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
      });
    },
  };
}

test("guard waits for an in-flight browser route before returning", async ({ page }) => {
  const requested = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  const source = await serve((request, response) => {
    if (request.url === "/hold") {
      requested.resolve();
      void release.promise.then(() => response.end("finished"));
      return;
    }
    response.setHeader("content-type", "text/html");
    response.end("<!doctype html><title>Fixture</title>");
  });

  let browserBody: Promise<string> | undefined;
  const guarded = withOriginGuard(page.context(), source.origin, async () => {
    await page.goto(source.origin);
    browserBody = page.evaluate(async () => (await fetch("/hold")).text());
    await requested.promise;
  });

  try {
    await requested.promise;
    // The local server holds the response past the test body's return.
    const result = await Promise.race([
      guarded.then(() => "scope returned"),
      setImmediate("route still in flight"),
    ]);
    expect(result).toBe("route still in flight");
  } finally {
    release.resolve();
    try {
      await guarded;
      expect(await browserBody).toBe("finished");
      // The response must have reached the browser before the origin closes.
      expect(await page.evaluate(async () => {
        const entries = performance.getEntriesByName(location.origin + "/hold");
        if (entries.length) return true;
        await new Promise<void>((resolve) => {
          const observer = new PerformanceObserver((list) => {
            if (list.getEntriesByName(location.origin + "/hold").length) {
              observer.disconnect();
              resolve();
            }
          });
          observer.observe({ type: "resource", buffered: true });
        });
        return true;
      })).toBe(true);
    } finally {
      await source.close();
    }
  }
});

test("guard blocks direct cross-origin requests and does not forward 307 or 308", async ({ page }) => {
  let crossOriginRequests = 0;
  const destination = await serve((_request, response) => {
    crossOriginRequests++;
    response.end("unexpected");
  });
  const source = await serve((request, response) => {
    if (request.url === "/redirect-307" || request.url === "/redirect-308") {
      response.writeHead(Number(request.url.slice(-3)), { location: destination.origin + "/target" });
      response.end();
      return;
    }
    response.setHeader("content-type", "text/html");
    response.end("<!doctype html><title>Fixture</title>");
  });

  try {
    await withOriginGuard(page.context(), source.origin, async () => {
      await page.goto(source.origin);
      const results = await page.evaluate(async (crossOrigin) => {
        return Promise.all([crossOrigin, "/redirect-307", "/redirect-308"].map(async (target) => {
          try {
            await fetch(target, { method: "POST", body: "synthetic fixture" });
            return "forwarded";
          } catch {
            return "blocked";
          }
        }));
      }, destination.origin + "/target");
      expect(results).toEqual(["blocked", "blocked", "blocked"]);
      expect(crossOriginRequests).toBe(0);
    });
  } finally {
    await Promise.all([source.close(), destination.close()]);
  }
});

test("direct smoke checks reject external redirects from session and health", async ({ request }) => {
  let forwarded = 0;
  const destination = await serve((incoming, response) => {
    forwarded++;
    response.writeHead(incoming.url === "/api/session" ? 401 : 200);
    response.end();
  });
  const source = await serve((incoming, response) => {
    response.writeHead(307, { location: new URL(incoming.url!, destination.origin).href });
    response.end();
  });

  try {
    const results = await Promise.allSettled([
      smokeResponse(request, source.origin, "/api/session", 401),
      smokeResponse(request, source.origin, "/health", 200),
    ]);
    expect(results.map((result) => result.status)).toEqual(["rejected", "rejected"]);
    expect(forwarded).toBe(0);
  } finally {
    await Promise.all([source.close(), destination.close()]);
  }
});
