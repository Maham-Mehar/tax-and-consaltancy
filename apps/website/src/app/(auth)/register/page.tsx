import { PageShell } from "@accutax/ui";

export default function RegisterPage() {
  return (
    <PageShell
      title="Create account"
      description="Register as an AccuTax customer to submit and track applications."
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Registration form will connect to identity APIs under{" "}
        <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
          src/server/modules/identity
        </code>
        .
      </p>
    </PageShell>
  );
}