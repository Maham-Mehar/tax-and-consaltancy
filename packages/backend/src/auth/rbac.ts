import { ForbiddenError } from "../lib/errors";
import type { Permission } from "./permissions";
import { roleHasPermission } from "./permissions";
import { requireSession } from "./session";

export async function requirePermission(permission: Permission) {
  const user = await requireSession();
  if (!roleHasPermission(user.role, permission)) {
    throw new ForbiddenError();
  }
  return user;
}