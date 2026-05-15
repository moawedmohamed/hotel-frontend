import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  actions,
}: SectionHeaderProps) => {
  return (
    <div className="mt-10 flex flex-col gap-4 border-b border-[#ece4d8] pb-6 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-[#b28a5b]">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-[#1d2b3a]">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-[#6c6358]">{subtitle}</p>}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-3">{actions}</div>
      )}
    </div>
  );
};
