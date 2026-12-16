import { PageShell } from "@accutax/ui";

export const instant = false;

type PageProps = { params: Promise<{ applicationId: string }> };

export default async function CustomerApplicationDetailPage({
  params,
}: PageProps) {
  const { applicationId } = await params;
  return (
    <PageShell
      title={`Application ${applicationId}`}
      description="Application timeline, forms, and required actions."
    />
  );
}