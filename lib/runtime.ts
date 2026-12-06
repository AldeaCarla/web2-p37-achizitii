export function runtimeConfig(env = process.env) {
  const { DATABASE_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL } = env;
  if (!DATABASE_URL || !/^postgres(?:ql)?:\/\//.test(DATABASE_URL)) {
    throw new Error("DATABASE_URL must be a PostgreSQL connection string.");
  }
  if (!BETTER_AUTH_SECRET || BETTER_AUTH_SECRET.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must be configured with at least 32 characters.");
  }
  let url: URL;
  try {
    url = new URL(BETTER_AUTH_URL ?? "");
  } catch {
    throw new Error("BETTER_AUTH_URL must be an origin.");
  }
  const local = url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if ((url.protocol !== "https:" && !local) || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash) {
    throw new Error("BETTER_AUTH_URL must be an HTTPS origin or a local test origin.");
  }
  return { databaseURL: DATABASE_URL, secret: BETTER_AUTH_SECRET, origin: url.origin, secure: !local };
}
