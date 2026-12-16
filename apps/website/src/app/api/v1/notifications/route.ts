import { jsonError, jsonOk } from "@/lib/http";

export async function GET() {
  try {
    return jsonOk([]);
  } catch (error) {
    return jsonError(error);
  }
}