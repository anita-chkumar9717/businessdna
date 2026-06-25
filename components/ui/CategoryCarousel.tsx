"use client";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  PieChart,
  Rocket,
  Shield,
  Sparkles,
  Star,
  UsersRound,
} from "lucide-react";
import { useRef } from "react";
import CategoryCard from "./CategoryCard";

const categories = [
  {
    title: "Upcoming\nIPO's",
    subtitle: "28 IPOs",
    icon: Rocket,
    accent: "#8b6fff",
    glow: "0 0 42px rgba(139,111,255,0.18)",
    panel:
      "radial-gradient(circle at 50% 3%, rgba(124,58,237,0.28), transparent 56%), linear-gradient(180deg, rgba(24,24,75,0.96), rgba(8,22,39,0.98))",
  },
  {
    title: "Top Mutual\nFund & ETF",
    subtitle: "156 Funds",
    icon: PieChart,
    accent: "#20e0d4",
    glow: "0 0 42px rgba(20,184,166,0.16)",
    panel:
      "radial-gradient(circle at 50% 3%, rgba(20,184,166,0.24), transparent 56%), linear-gradient(180deg, rgba(5,64,71,0.96), rgba(6,24,35,0.98))",
  },
  {
    title: "High\nDividend\nPaying Co.",
    subtitle: "132 Stocks",
    icon: Gift,
    accent: "#f7bd39",
    glow: "0 0 42px rgba(234,179,8,0.14)",
    panel:
      "radial-gradient(circle at 50% 2%, rgba(234,179,8,0.16), transparent 54%), linear-gradient(180deg, rgba(45,43,26,0.96), rgba(9,22,32,0.98))",
  },
  {
    title: "Bonds",
    subtitle: "87 Bonds",
    icon: Shield,
    accent: "#8bed58",
    glow: "0 0 42px rgba(34,197,94,0.16)",
    panel:
      "radial-gradient(circle at 50% 3%, rgba(34,197,94,0.22), transparent 55%), linear-gradient(180deg, rgba(13,66,45,0.96), rgba(6,24,35,0.98))",
  },
  {
    title: "FII & DII\nActivity",
    subtitle: "Live Data",
    icon: UsersRound,
    accent: "#7669ef",
    glow: "0 0 42px rgba(99,102,241,0.18)",
    panel:
      "radial-gradient(circle at 50% 3%, rgba(99,102,241,0.26), transparent 56%), linear-gradient(180deg, rgba(20,25,78,0.96), rgba(7,18,39,0.98))",
  },
  {
    title: "AI Summary\nof Indices",
    subtitle: "Smart Insights",
    icon: Sparkles,
    accent: "#f062a4",
    glow: "0 0 42px rgba(236,72,153,0.16)",
    panel:
      "radial-gradient(circle at 50% 3%, rgba(236,72,153,0.22), transparent 56%), linear-gradient(180deg, rgba(54,22,47,0.96), rgba(13,20,36,0.98))",
  },
];

export default function CategoryCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  function scrollCarousel(direction: "left" | "right") {
    carouselRef.current?.scrollBy({
      left: direction === "left" ? -360 : 360,
      behavior: "smooth",
    });
  }

  return (
    <section className="group mx-3 mt-4 rounded-[17px] border border-violet-400/15 bg-[radial-gradient(circle_at_0%_0%,rgba(124,58,237,0.22),transparent_28%),linear-gradient(110deg,rgba(11,14,42,0.98),rgba(7,15,35,0.98)_54%,rgba(5,20,34,0.98))] px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_0_1px_rgba(139,92,246,0.08),0_22px_60px_rgba(0,0,0,0.28)] sm:mx-5 sm:px-7 lg:px-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Star className="h-6 w-6 text-violet-400" />
          <h1 className="text-sm font-black uppercase tracking-normal text-white sm:text-base">
            More of Stocks
          </h1>
        </div>

        <button
          type="button"
          className="flex h-9 items-center gap-3 rounded-[13px] border border-violet-500/80 px-4 text-[11px] font-black uppercase tracking-[0.08em] text-white shadow-[0_0_28px_rgba(139,92,246,0.16),inset_0_0_18px_rgba(124,58,237,0.08)] transition hover:bg-violet-400/10 sm:px-5"
        >
          Explore All
          <ArrowRight className="h-3.5 w-3.5 text-fuchsia-400" />
        </button>
      </div>

      <div className="relative">
        <button
          type="button"
          aria-label="Previous stock categories"
          onClick={() => scrollCarousel("left")}
          className="absolute -left-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-slate-900/80 text-white opacity-0 shadow-[inset_0_0_18px_rgba(148,163,184,0.12)] transition duration-200 hover:border-violet-300/70 focus-visible:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 sm:-left-1"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={carouselRef}
          className="flex snap-x justify-start gap-5 overflow-x-auto scroll-smooth px-10 pb-1 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-14 lg:justify-center xl:gap-6"
        >
          {categories.map((category) => (
            <div key={category.title} className="snap-center">
              <CategoryCard {...category} />
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Next stock categories"
          onClick={() => scrollCarousel("right")}
          className="absolute -right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-slate-900/80 text-white opacity-0 shadow-[inset_0_0_18px_rgba(148,163,184,0.12)] transition duration-200 hover:border-violet-300/70 focus-visible:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 sm:-right-1"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
