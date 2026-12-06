import { setTimeout as delay } from "node:timers/promises";

const { RENDER_API_KEY, RENDER_SERVICE_ID, GITHUB_SHA } = process.env;
if (!RENDER_API_KEY || !/^srv-[a-zA-Z0-9]+$/.test(RENDER_SERVICE_ID ?? "") ||
    !/^[a-f0-9]{40}$/.test(GITHUB_SHA ?? "")) {
  throw new Error("Render deployment configuration is incomplete.");
}

const endpoint = new URL(`https://api.render.com/v1/services/${RENDER_SERVICE_ID}/deploys`);
async function renderRequest(url, method, body) {
  const response = await fetch(url, {
    method,
    headers: {
      authorization: `Bearer ${RENDER_API_KEY}`,
      "content-type": "application/json",
    },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Render returned HTTP ${response.status}.`);
  return response.json();
}

const deploy = await renderRequest(endpoint, "POST", { commitId: GITHUB_SHA });
if (!/^dep-[a-zA-Z0-9]+$/.test(deploy.id ?? "")) {
  throw new Error("Render did not return a deployment ID.");
}
const statusURL = new URL(`${endpoint.pathname}/${deploy.id}`, endpoint);
const inProgress = new Set(["created", "queued", "build_in_progress", "pre_deploy_in_progress", "update_in_progress"]);
const deadline = Date.now() + 15 * 60_000;

while (Date.now() < deadline) {
  const result = await renderRequest(statusURL, "GET");
  if (result.status === "live") {
    if (result.commit?.id !== GITHUB_SHA) throw new Error("Unexpected live commit.");
    console.log(`Render is serving ${GITHUB_SHA}.`);
    process.exit(0);
  }
  if (!inProgress.has(result.status)) throw new Error("Render deployment stopped before becoming live.");
  await delay(15_000);
}
throw new Error("Timed out waiting for the verified commit to become live.");
