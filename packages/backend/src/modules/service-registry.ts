import type { ServiceSlug } from "@accutax/types";

export interface ServiceWorkflowModule {
  slug: ServiceSlug;
  /** Human-readable steps shown in the application wizard */
  steps: readonly { id: string; title: string }[];
}

const modules = new Map<ServiceSlug, ServiceWorkflowModule>();

export function registerServiceModule(module: ServiceWorkflowModule) {
  modules.set(module.slug, module);
}

export function getServiceModule(
  slug: ServiceSlug,
): ServiceWorkflowModule | undefined {
  return modules.get(slug);
}

export function listServiceModules(): ServiceWorkflowModule[] {
  return [...modules.values()];
}