export const ROLES = {
  CUSTOMER: "customer",
  ADMIN: "admin",
  SUPER_ADMIN: "super_admin",
  REVIEWER: "reviewer",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const PERMISSIONS = {
  APPLICATION_READ_OWN: "application:read:own",
  APPLICATION_WRITE_OWN: "application:write:own",
  APPLICATION_READ_ALL: "application:read:all",
  APPLICATION_REVIEW: "application:review",
  DOCUMENT_READ_OWN: "document:read:own",
  DOCUMENT_VERIFY: "document:verify",
  PAYMENT_READ_OWN: "payment:read:own",
  PAYMENT_MANAGE: "payment:manage",
  CUSTOMER_MANAGE: "customer:manage",
  SERVICE_MANAGE: "service:manage",
  AUDIT_READ: "audit:read",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  [ROLES.CUSTOMER]: [
    PERMISSIONS.APPLICATION_READ_OWN,
    PERMISSIONS.APPLICATION_WRITE_OWN,
    PERMISSIONS.DOCUMENT_READ_OWN,
    PERMISSIONS.PAYMENT_READ_OWN,
  ],
  [ROLES.REVIEWER]: [
    PERMISSIONS.APPLICATION_READ_ALL,
    PERMISSIONS.APPLICATION_REVIEW,
    PERMISSIONS.DOCUMENT_VERIFY,
  ],
  [ROLES.ADMIN]: [
    PERMISSIONS.APPLICATION_READ_ALL,
    PERMISSIONS.APPLICATION_REVIEW,
    PERMISSIONS.DOCUMENT_VERIFY,
    PERMISSIONS.PAYMENT_MANAGE,
    PERMISSIONS.CUSTOMER_MANAGE,
    PERMISSIONS.SERVICE_MANAGE,
  ],
  [ROLES.SUPER_ADMIN]: Object.values(PERMISSIONS),
};

export function roleHasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}