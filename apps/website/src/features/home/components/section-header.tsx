interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  id?: string;
  className?: string;
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  className = "",
  dark = false,
}: SectionHeaderProps) {
  return (
    <header className={`max-w-3xl ${className}`}>
      {eyebrow ? (
        <p
          className={`mb-3 text-[11px] font-bold uppercase tracking-[0.18em] ${
            dark ? "text-[#D6AA59]" : "text-[#168A8A]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={`font-[family-name:var(--font-manrope)] text-2xl font-semibold tracking-tight md:text-3xl ${
          dark ? "text-white" : "text-[#102B46]"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${
            dark ? "text-white/75" : "text-[#334155]"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </header>
  );
}