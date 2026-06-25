"use client";

import {
  Car,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  HeartPulse,
  Landmark,
  ShoppingBag,
  SlidersHorizontal,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useRef } from "react";
import SectorCard from "./SectorCard";

const sectors = [
  {
    name: "Finance",
    stocks: "245 Stocks",
    icon: Landmark,
    accent: "#83ee57",
    glow: "0 0 42px rgba(34,197,94,0.18)",
    panel:
      "radial-gradient(circle at 50% 5%, rgba(34,197,94,0.28), transparent 56%), linear-gradient(180deg, rgba(8,61,44,0.96), rgba(6,24,35,0.98))",
  },
  {
    name: "Health\nCare",
    stocks: "112 Stocks",
    icon: HeartPulse,
    accent: "#ff5f8f",
    glow: "0 0 42px rgba(244,63,94,0.16)",
    panel:
      "radial-gradient(circle at 50% 4%, rgba(244,63,94,0.22), transparent 55%), linear-gradient(180deg, rgba(54,18,42,0.96), rgba(13,20,36,0.98))",
  },
  {
    name: "IT",
    stocks: "198 Stocks",
    icon: CodeXml,
    accent: "#6d7dff",
    glow: "0 0 42px rgba(99,102,241,0.18)",
    panel:
      "radial-gradient(circle at 50% 3%, rgba(99,102,241,0.26), transparent 56%), linear-gradient(180deg, rgba(18,24,70,0.96), rgba(8,18,39,0.98))",
  },
  {
    name: "Auto\nMobile",
    stocks: "78 Stocks",
    icon: Car,
    accent: "#ff7a24",
    glow: "0 0 42px rgba(249,115,22,0.15)",
    panel:
      "radial-gradient(circle at 50% 4%, rgba(249,115,22,0.2), transparent 54%), linear-gradient(180deg, rgba(62,29,25,0.96), rgba(15,21,31,0.98))",
  },
  {
    name: "Energy",
    stocks: "92 Stocks",
    icon: Zap,
    accent: "#f8c044",
    glow: "0 0 42px rgba(234,179,8,0.14)",
    panel:
      "radial-gradient(circle at 50% 3%, rgba(234,179,8,0.16), transparent 54%), linear-gradient(180deg, rgba(45,42,25,0.96), rgba(8,23,32,0.98))",
  },
  {
    name: "FMCG",
    stocks: "64 Stocks",
    icon: ShoppingBag,
    accent: "#24e6df",
    glow: "0 0 42px rgba(20,184,166,0.16)",
    panel:
      "radial-gradient(circle at 50% 3%, rgba(20,184,166,0.24), transparent 56%), linear-gradient(180deg, rgba(6,65,70,0.96), rgba(6,24,35,0.98))",
  },
];

export default function SectorCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  function scrollCarousel(direction: "left" | "right") {
    carouselRef.current?.scrollBy({
      left: direction === "left" ? -360 : 360,
      behavior: "smooth",
    });
  }

  return (
    <section className="group mx-3 mt-4 rounded-[17px] border border-cyan-400/10 bg-[radial-gradient(circle_at_0%_0%,rgba(20,184,166,0.18),transparent_28%),linear-gradient(110deg,rgba(4,27,37,0.98),rgba(9,15,36,0.98)_52%,rgba(4,24,37,0.98))] px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_0_1px_rgba(34,211,238,0.06),0_22px_60px_rgba(0,0,0,0.3)] sm:mx-5 sm:px-7 lg:px-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <TrendingUp className="h-6 w-6 text-teal-300" />
          <h1 className="text-sm font-black uppercase tracking-normal text-white sm:text-base">
            Top Sectors & Stocks
          </h1>
        </div>

        <button
          type="button"
          className="flex h-9 items-center gap-3 rounded-[13px] border border-cyan-400/80 px-4 text-[11px] font-black uppercase tracking-[0.08em] text-white shadow-[0_0_28px_rgba(6,182,212,0.16),inset_0_0_18px_rgba(8,145,178,0.08)] transition hover:bg-cyan-400/10 sm:px-5"
        >
          Filters
          <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-300" />
        </button>
      </div>

      <div className="relative">
        <button
          type="button"
          aria-label="Previous sectors"
          onClick={() => scrollCarousel("left")}
          className="absolute -left-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-slate-900/80 text-white opacity-0 shadow-[inset_0_0_18px_rgba(148,163,184,0.12)] transition duration-200 hover:border-cyan-300/70 focus-visible:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 sm:-left-1"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={carouselRef}
          className="flex snap-x justify-start gap-5 overflow-x-auto scroll-smooth px-10 pb-1 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-14 lg:justify-center xl:gap-6"
        >
          {sectors.map((sector) => (
            <div key={sector.name} className="snap-center">
              <SectorCard {...sector} />
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Next sectors"
          onClick={() => scrollCarousel("right")}
          className="absolute -right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-slate-900/80 text-white opacity-0 shadow-[inset_0_0_18px_rgba(148,163,184,0.12)] transition duration-200 hover:border-cyan-300/70 focus-visible:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 sm:-right-1"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
