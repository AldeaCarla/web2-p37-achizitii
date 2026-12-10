import { createHmac } from "node:crypto";
import { database } from "./db";
import { runtimeConfig } from "./runtime";

export async function allowLogin(email: string) {
  const key = createHmac("sha256", runtimeConfig().secret).update(email).digest("hex");
  const connection = await database().pool.connect();
  const window = Math.floor(Date.now() / 60_000);
  async function consume(bucket: string, maximum: number) {
    const result = await connection.query(
      `INSERT INTO "LoginLimit" ("key", "window", "count") VALUES ($1, $2, 1)
       ON CONFLICT ("key") DO UPDATE SET "window" = EXCLUDED."window",
         "count" = CASE WHEN "LoginLimit"."window" < EXCLUDED."window" THEN 1 ELSE "LoginLimit"."count" + 1 END
       WHERE "LoginLimit"."window" < EXCLUDED."window"
          OR ("LoginLimit"."window" = EXCLUDED."window" AND "LoginLimit"."count" < $3)`,
      [bucket, window, maximum],
    );
    return result.rowCount === 1;
  }

  try {
    await connection.query("BEGIN");
    if (!await consume(key, 5) || !await consume("global", 120)) {
      await connection.query("ROLLBACK");
      return false;
    }
    await connection.query("COMMIT");
  } catch (error) {
    await connection.query("ROLLBACK");
    throw error;
  } finally {
    connection.release();
  }
  // Cleanup happens after the locks on the account and global buckets are released.
  await database().pool.query('DELETE FROM "LoginLimit" WHERE "window" < $1', [window - 1]);
  return true;
}
