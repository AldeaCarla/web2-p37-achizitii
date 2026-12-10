import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { database } from "./db";
import { runtimeConfig } from "./runtime";

function createAuth() {
  const config = runtimeConfig();
  return betterAuth({
    baseURL: config.origin,
    secret: config.secret,
    database: prismaAdapter(database().client, { provider: "postgresql" }),
    trustedOrigins: [config.origin],
    emailAndPassword: { enabled: true, disableSignUp: true, maxPasswordLength: 128 },
    advanced: {
      useSecureCookies: config.secure,
      defaultCookieAttributes: { httpOnly: true, sameSite: "lax", secure: config.secure },
    },
    // The route applies a PostgreSQL-backed limit independent of proxy headers.
    rateLimit: { enabled: false },
    session: { cookieCache: { enabled: false } },
  });
}

let instance: ReturnType<typeof createAuth> | undefined;
export const auth = () => instance ??= createAuth();
