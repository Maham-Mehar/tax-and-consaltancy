import { UnauthorizedError } from "../lib/errors";
import type { Role } from "./permissions";

export interface SessionUser {
  id: string;
  email: string;
  role: Role;
}

/**
 * Placeholder until Auth.js (or similar) is wired.
 * API routes and Server Actions should call `requireSession()` instead of reading cookies directly.
 */
export async function getSession(): Promise<SessionUser | null> {
  return null;
}

export async function requireSession(): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    throw new UnauthorizedError();
  }
  return session;
}