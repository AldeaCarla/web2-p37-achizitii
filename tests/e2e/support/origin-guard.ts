import type { BrowserContext } from "@playwright/test";

export async function withOriginGuard(context: BrowserContext, expectedOrigin: string, run: () => Promise<void>) {
  const pending = new Set<Promise<void>>();
  const errors: unknown[] = [];
  let draining = false;

  await context.route("**/*", (route) => {
    // Keep interception active until the fixture closes the browser context.
    if (draining) return route.abort();

    const handling = (async () => {
      const url = new URL(route.request().url());
      if (url.origin !== expectedOrigin) return route.abort();

      const response = await route.fetch({ maxRedirects: 0 });
      const location = response.headers().location;
      if (response.status() >= 300 && response.status() < 400 &&
          location && new URL(location, url).origin !== expectedOrigin) {
        return route.abort();
      }
      await route.fulfill({ response });
    })().catch(async (error: unknown) => {
      errors.push(error);
      try {
        await route.abort();
      } catch (abortError) {
        errors.push(abortError);
      }
    });

    pending.add(handling);
    return handling.finally(() => pending.delete(handling));
  });

  try {
    await run();
  } catch (error) {
    errors.push(error);
  } finally {
    draining = true;
    await Promise.all(pending);
  }
  if (errors.length === 1) throw errors[0];
  if (errors.length > 1) throw new AggregateError(errors, "Smoke test and route handling failed.");
}
