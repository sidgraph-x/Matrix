import ErasStage from "@/components/home/eras/ErasStage";
import LandingOverlay from "@/components/home/LandingOverlay";

export default function Home() {
  return (
    <div className="h-[100svh] min-h-[640px] bg-night p-[clamp(8px,1.4vw,24px)]">
      <div className="relative h-full overflow-hidden border border-white/30">
        <ErasStage />

        {/* editorial hairlines, as in the artwork's own panels */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[4%] hidden w-px bg-white/40 md:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[4%] hidden w-px bg-white/40 md:block" />

        <LandingOverlay />
      </div>
    </div>
  );
}
