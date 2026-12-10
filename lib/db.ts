import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";

const globalDatabase = globalThis as typeof globalThis & {
  p37Database?: ReturnType<typeof connect>;
};

function connect() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is required.");
  const pool = new Pool({
    connectionString,
    max: 5,
    connectionTimeoutMillis: 2_000,
    query_timeout: 2_000,
    statement_timeout: 2_000,
  });
  return { pool, client: new PrismaClient({ adapter: new PrismaPg(pool) }) };
}

export function database() {
  return globalDatabase.p37Database ??= connect();
}
