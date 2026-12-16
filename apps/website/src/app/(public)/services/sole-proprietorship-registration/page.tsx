import { SERVICE_SLUGS } from "@accutax/types";
import { ServiceSlugPage } from "../_lib/service-slug-page";

export default function Page() {
  return <ServiceSlugPage slug={SERVICE_SLUGS.SOLE_PROPRIETORSHIP_REGISTRATION} />;
}