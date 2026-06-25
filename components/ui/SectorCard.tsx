import type { LucideIcon } from "lucide-react";

type SectorCardProps = {
  name: string;
  stocks: string;
  icon: LucideIcon;
  accent: string;
  glow: string;
  panel: string;
};

export default function SectorCard({
  name,
  stocks,
  icon: Icon,
  accent,
  glow,
  panel,
}: SectorCardProps) {
  return (
    <article
      className="group relative flex h-[146px] w-[124px] shrink-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[16px] border bg-[#071424] px-3 text-center transition duration-300 hover:-translate-y-1 sm:h-[155px] sm:w-[135px] lg:h-[146px] lg:w-[124px] xl:h-[155px] xl:w-[135px]"
      style={{
        background: panel,
        borderColor: accent,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 18px 40px rgba(0,0,0,0.18), ${glow}`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-3 top-0 h-px opacity-70"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      <Icon
        className="mb-3 h-10 w-10 stroke-[1.9] transition duration-300 group-hover:scale-110 sm:h-11 sm:w-11"
        style={{
          color: accent,
          filter: `drop-shadow(0 0 14px ${accent})`,
        }}
      />

      <h2 className="whitespace-pre-line text-[15px] font-black uppercase leading-[1.1] tracking-normal text-white sm:text-base">
        {name}
      </h2>

      <p className="mt-2 text-xs font-medium text-slate-400 sm:text-[13px]">
        {stocks}
      </p>
    </article>
  );
}
