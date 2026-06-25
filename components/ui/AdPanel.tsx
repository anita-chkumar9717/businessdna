export default function AdPanel() {
  return (
    <aside
      aria-label="Advertisement panel"
      className="sticky top-24 hidden h-[calc(100vh-7rem)] min-h-[520px] w-[118px] shrink-0 rounded-[16px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.78),rgba(3,10,21,0.9))] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_50px_rgba(0,0,0,0.35)] xl:block 2xl:w-[136px]"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[13px] border border-cyan-300/10 bg-[radial-gradient(circle_at_50%_0%,rgba(20,184,166,0.16),transparent_42%),linear-gradient(180deg,rgba(2,21,35,0.9),rgba(7,12,25,0.94))] p-3">
        <div className="h-16 rounded-xl border border-white/10 bg-white/[0.03]" />

        <div className="grid flex-1 place-items-center" aria-hidden="true">
          <div className="h-12 w-12 rounded-full border border-cyan-300/30 bg-cyan-300/10 shadow-[0_0_28px_rgba(34,211,238,0.16)]" />
        </div>

        <div className="h-16 rounded-xl border border-white/10 bg-white/[0.03]" />
      </div>
    </aside>
  );
}
