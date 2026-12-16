import { jsonError, jsonOk } from "@/lib/http";

export async function GET() {
  try {
    // TODO: List applications for authenticated customer/admin
    return jsonOk([]);
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST() {
  try {
    // TODO: Create draft application (service slug + payload)
    return jsonOk({ id: "placeholder" }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}