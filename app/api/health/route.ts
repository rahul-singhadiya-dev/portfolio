import { jsonOk } from "@/lib/api";

export async function GET() {
  const requestId = crypto.randomUUID();
  return jsonOk({ data: { ok: true } }, 200, { "x-request-id": requestId });
}
