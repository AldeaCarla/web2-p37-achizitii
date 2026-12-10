import { auth } from "../../../lib/auth";

export async function GET(request: Request) {
  const headers = { "cache-control": "no-store" };
  try {
    const session = await auth().api.getSession({ headers: request.headers });
    return session
      ? Response.json({ status: "authenticated" }, { headers })
      : Response.json({ status: "unauthenticated" }, { status: 401, headers });
  } catch {
    return Response.json({ status: "unavailable" }, { status: 503, headers });
  }
}
