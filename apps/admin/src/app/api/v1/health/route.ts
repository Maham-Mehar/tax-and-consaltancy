import { jsonOk } from "@/lib/http";

export async function GET() {
  return jsonOk({
    status: "ok",
    service: "accutax-admin-api",
    timestamp: new Date().toISOString(),
  });
}