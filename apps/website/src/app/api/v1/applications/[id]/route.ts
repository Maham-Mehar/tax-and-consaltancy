import { NotFoundError } from "@accutax/backend";
import { jsonError, jsonOk } from "@/lib/http";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    if (!id) throw new NotFoundError("Application");
    return jsonOk({ id, status: "draft" });
  } catch (error) {
    return jsonError(error);
  }
}