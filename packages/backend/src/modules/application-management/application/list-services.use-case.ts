import { ACCUTAX_SERVICE_CATALOG } from "@accutax/types";
import { bootstrapServiceModules } from "../../bootstrap";
import { listServiceModules } from "../../service-registry";

export function listPublicServices() {
  bootstrapServiceModules();
  const workflows = listServiceModules();
  return ACCUTAX_SERVICE_CATALOG.map((service) => ({
    ...service,
    workflow: workflows.find((w) => w.slug === service.slug)?.steps ?? [],
  }));
}