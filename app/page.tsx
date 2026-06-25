import AdPanel from "@/components/ui/AdPanel";
import Navbar from "@/components/ui/Navbar";
import CategoryCarousel from "@/components/ui/CategoryCarousel";
import SectorCarousel from "@/components/ui/SectorCarousel";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090B] px-0 py-0 xl:px-3 2xl:px-4">
      <div className="mx-auto flex max-w-[1840px] items-start gap-3 2xl:gap-4">
        <AdPanel />

        <div className="min-w-0 flex-1 xl:max-w-[calc(100vw-270px)] 2xl:max-w-[1540px]">
          <Navbar />

          <SectorCarousel />

          <CategoryCarousel />
        </div>

        <AdPanel />
      </div>
    </main>
  );
}
