import { database } from "../../lib/db";

export async function GET() {
  const headers = { "cache-control": "no-store" };
  try {
    await database().pool.query("SELECT 1");
    return Response.json({ status: "ok" }, { headers });
  } catch {
    return Response.json({ status: "unavailable" }, { status: 503, headers });
  }
}
