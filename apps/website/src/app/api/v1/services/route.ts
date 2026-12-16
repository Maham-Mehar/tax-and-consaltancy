import { jsonError, jsonOk } from "@/lib/http";
import { listPublicServices } from "@accutax/backend";

export async function GET() {
  try {
    return jsonOk(listPublicServices());
  } catch (error) {
    return jsonError(error);
  }
}