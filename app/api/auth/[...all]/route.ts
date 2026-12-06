import { auth } from "../../../../lib/auth";
import { allowLogin } from "../../../../lib/login-limit";
import { runtimeConfig } from "../../../../lib/runtime";

export const runtime = "nodejs";

const error = (status: number, message: string) => Response.json({ message }, {
  status,
  headers: { "cache-control": "no-store" },
});

async function readCredentials(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json" || !request.body) return;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let body = "";
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        return;
      }
      body += decoder.decode(value, { stream: true });
    }
    const value = JSON.parse(body + decoder.decode());
    if (!value || typeof value.email !== "string" || typeof value.password !== "string") return;
    const email = value.email.trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        value.password.length === 0 || value.password.length > 128) return;
    return { email, password: value.password };
  } catch {
    return;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  try {
    const origin = runtimeConfig().origin;
    if (request.headers.get("origin") !== origin) return error(403, "Cerere refuzată.");
    const path = new URL(request.url).pathname;
    if (path === "/api/auth/sign-out") {
      const response = await auth().handler(new Request(`${origin}${path}`, {
        method: "POST",
        headers: {
          origin,
          "content-type": "application/json",
          cookie: request.headers.get("cookie") ?? "",
        },
        body: "{}",
      }));
      return response.ok ? response : error(503, "Deconectarea este temporar indisponibilă.");
    }
    if (path !== "/api/auth/sign-in/email") return error(403, "Acțiune indisponibilă.");
    const credentials = await readCredentials(request);
    if (!credentials) return error(400, "Date de autentificare invalide.");
    if (!await allowLogin(credentials.email)) return error(429, "Prea multe încercări. Încearcă din nou peste un minut.");
    const response = await auth().handler(new Request(`${origin}${path}`, {
      method: "POST",
      headers: { origin, "content-type": "application/json" },
      body: JSON.stringify(credentials),
    }));
    if (response.ok) {
      const headers = new Headers({ "cache-control": "no-store" });
      for (const cookie of response.headers.getSetCookie()) headers.append("set-cookie", cookie);
      return Response.json({ status: "ok" }, { headers });
    }
    if (response.status < 500) return error(401, "Date de autentificare invalide.");
  } catch {
    // Defer request details and credential values to neither logs nor responses.
  }
  return error(503, "Autentificarea este temporar indisponibilă.");
}
