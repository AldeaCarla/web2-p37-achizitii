import { expect, type APIRequestContext } from "@playwright/test";

const redacted = "[REDACTED]";

export async function withSafeSmokeErrors(
  credentials: ReadonlyArray<string | undefined>,
  run: () => Promise<void>,
) {
  const values = credentials.filter((value): value is string => Boolean(value));
  const [email, password] = credentials;
  const variants = new Set(values.flatMap((value) => [
    value,
    encodeURIComponent(value),
    JSON.stringify(value).slice(1, -1),
  ]));
  if (email && password) {
    variants.add(email.toLowerCase());
    variants.add(Buffer.from(`${email}:${password}`).toString("base64"));
  }
  const sensitiveValues = [...variants].sort((a, b) => b.length - a.length);

  function redact(text: string) {
    const headersRemoved = text
      .replace(/(\b(?:cookie|set-cookie|authorization|proxy-authorization)\b["']?\s*[:=][ \t]*)[^\r\n]*/gi, `$1${redacted}`)
      .replace(/(https?:\/\/)[^\s/@]+@/gi, `$1${redacted}@`);
    return sensitiveValues.reduce((value, sensitive) => value.replaceAll(sensitive, redacted), headersRemoved);
  }

  const seen = new WeakSet<Error>();
  function safeError(original: unknown): Error {
    if (!(original instanceof Error)) {
      return new Error(typeof original === "string" ? redact(original) : "Smoke test rejected with a non-Error value.");
    }
    if (seen.has(original)) return new Error("Repeated smoke error omitted.");
    seen.add(original);
    const cause = original.cause === undefined ? undefined : safeError(original.cause);
    const message = redact(original.message);
    const error = original instanceof AggregateError
      ? new AggregateError(original.errors.map(safeError), message, { cause })
      : new Error(message, { cause });
    error.name = redact(original.name);
    if (original.stack) error.stack = redact(original.stack);
    return error;
  }

  try {
    await run();
  } catch (error) {
    // Throw only sanitized copies. Playwright errors can carry a raw network call log.
    throw safeError(error);
  }
}

export async function smokeResponse(request: APIRequestContext, origin: string, path: string, status: number) {
  const url = new URL(path, origin);
  expect(url.origin).toBe(origin);
  const response = await request.get(url.href, { maxRedirects: 0 });
  expect(new URL(response.url()).origin).toBe(origin);
  expect(response.status()).toBe(status);
  return response;
}
