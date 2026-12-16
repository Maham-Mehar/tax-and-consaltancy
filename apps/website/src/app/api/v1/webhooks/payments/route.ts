import { jsonError, jsonOk } from "@/lib/http";

export async function POST(request: Request) {
  try {
    await request.text();
    return jsonOk({ received: true });
  } catch (error) {
    return jsonError(error);
  }
}