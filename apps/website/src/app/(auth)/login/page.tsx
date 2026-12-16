import { PageShell } from "@accutax/ui";

export default function LoginPage() {
  return (
    <PageShell
      title="Sign in"
      description="Access your AccuTax customer dashboard and applications."
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Authentication UI will be implemented in the identity feature module.
      </p>
    </PageShell>
  );
}