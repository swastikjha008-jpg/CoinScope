import { askOpenRouter, OpenRouterError } from "@/lib/api/openrouter";
import { parseResearchRequest } from "@/lib/research";

const headers = { "Cache-Control": "no-store" };
const payloadLimit = 128_000;

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return Response.json({ error: "Expected a JSON research request." }, { status: 415, headers });
  }

  if (Number(request.headers.get("content-length")) > payloadLimit) {
    return Response.json({ error: "This research request is too long." }, { status: 413, headers });
  }

  let input: unknown;
  try {
    const body = await request.text();
    if (body.length > payloadLimit) return Response.json({ error: "This research request is too long." }, { status: 413, headers });
    input = JSON.parse(body);
  } catch {
    return Response.json({ error: "Could not read the research request." }, { status: 400, headers });
  }

  const research = parseResearchRequest(input);
  if (!research) return Response.json({ error: "Enter a valid research question and try again." }, { status: 400, headers });

  try {
    return Response.json(await askOpenRouter(research, request.signal), { headers });
  } catch (error) {
    if (error instanceof OpenRouterError) return Response.json({ error: error.message }, { status: error.status, headers });
    return Response.json({ error: "Research is temporarily unavailable." }, { status: 502, headers });
  }
}
