import type { Metadata } from "next";
import { ManifestoBody, ManifestoHeader } from "@/components/manifesto/Manifesto";

export const metadata: Metadata = {
  title: "Manifesto — Matrix Intelligence PBC",
  description: "Matrix Intelligence PBC is a research lab focused on building S3I, a metacognitive system that trains specialised models for the people and organisations they work with. We believe every human has a right to safe and sustainable intelligence.",
};

export default function Manifesto() {
  return (
    <article className="helvetica wrap pt-[clamp(56px,8vw,112px)] pb-[clamp(80px,10vw,128px)]">
      <div className="mx-auto max-w-[680px]">
                <ManifestoHeader />
        <ManifestoBody />
      </div>
    </article>
  );
}
