import type { LucideIcon } from "lucide-react";

type CategoryCardProps = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: string;
  glow: string;
  panel: string;
};

export default function CategoryCard({
  title,
  subtitle,
  icon: Icon,
  accent,
  glow,
  panel,
}: CategoryCardProps) {
  return (
    <article
      className="group relative flex h-[124px] w-[121px] shrink-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[14px] border bg-[#071424] px-3 text-center transition duration-300 hover:-translate-y-1 sm:h-[135px] sm:w-[137px] lg:w-[133px] xl:w-[140px]"
      style={{
        background: panel,
        borderColor: accent,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 18px 42px rgba(0,0,0,0.2), ${glow}`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-3 top-0 h-px opacity-70"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      <Icon
        className="mb-3 h-9 w-9 stroke-[1.9] transition duration-300 group-hover:scale-110 sm:h-10 sm:w-10"
        style={{
          color: accent,
          filter: `drop-shadow(0 0 14px ${accent})`,
        }}
      />

      <h2 className="whitespace-pre-line text-[13px] font-black uppercase leading-[1.12] tracking-[0.04em] text-white sm:text-[15px]">
        {title}
      </h2>

      <p className="mt-2 text-[11px] font-medium text-slate-400 sm:text-xs">
        {subtitle}
      </p>
    </article>
  );
}
