import {
  BookOpen,
  Dna,
  Newspaper,
  Search,
  User,
  WalletCards,
} from "lucide-react";

const navItems = [
  {
    label: "Finance Dictionary",
    icon: BookOpen,
    color: "text-cyan-300",
  },
  {
    label: "Personal Finance",
    icon: WalletCards,
    color: "text-violet-400",
  },
  {
    label: "Company DNA",
    icon: Dna,
    color: "text-lime-400",
  },
  {
    label: "News",
    icon: Newspaper,
    color: "text-amber-400",
  },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex min-h-[72px] max-w-[1580px] items-center gap-3 rounded-[26px] border border-white/10 bg-[#050a13]/90 px-5 py-3 shadow-[0_0_0_1px_rgba(19,227,214,0.25),0_0_60px_rgba(91,86,255,0.18),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:px-7 lg:gap-7">
        <a href="#" className="flex shrink-0 items-center gap-3">
          <span className="relative flex h-9 w-9 items-end gap-1">
            <span className="h-6 w-1.5 rounded-sm bg-gradient-to-t from-teal-500 to-emerald-300" />
            <span className="h-8 w-1.5 rounded-sm bg-gradient-to-t from-cyan-500 to-lime-300" />
            <span className="h-5 w-1.5 rounded-sm bg-gradient-to-t from-emerald-500 to-cyan-300" />
            <span className="absolute -bottom-1 left-0 h-px w-full bg-cyan-300/50" />
          </span>
          <span className="text-xl font-black uppercase tracking-normal text-white">
            Logo
          </span>
        </a>

        <label className="hidden h-14 min-w-64 max-w-[465px] flex-1 items-center gap-3 rounded-full border border-white/10 bg-slate-900/80 px-5 shadow-[inset_0_0_24px_rgba(148,163,184,0.08)] md:flex">
          <Search className="h-6 w-6 shrink-0 text-slate-100" />
          <input
            type="search"
            placeholder="Search companies, stocks, topics..."
            className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-slate-400"
          />
          <kbd className="hidden rounded-lg border border-white/10 bg-slate-800/80 px-3 py-1 text-xs text-slate-300 xl:block">
            Ctrl K
          </kbd>
        </label>

        <nav className="ml-auto hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                href="#"
                key={item.label}
                className="group flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.08em] text-slate-100 transition hover:text-white"
              >
                <Icon
                  className={`h-7 w-7 shrink-0 stroke-[2.1] ${item.color} transition group-hover:scale-105`}
                />
                <span className="max-w-28 leading-tight">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center lg:ml-0">
          <button
            type="button"
            aria-label="Open profile"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-slate-900/80 text-white shadow-[inset_0_0_18px_rgba(148,163,184,0.12)] transition hover:border-cyan-300/60"
          >
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
