/*
 * The manifesto, written once and set in two places: its own page, and the panel that opens
 * over the landing page's artwork. `compact` tightens the type for the panel.
 */

const BODY = [
  "We are at the dawn of superintelligence. As we think about a world where humans and superintelligence coexist, what matters most to us is preserving the values, creativity and judgement that people bring to their work. You spend years building expertise. Over those years, you develop your own sense of which problems are worth solving and how you want to solve them.",
  "Today’s AI systems are built to perform many of the same task functions for everyone; trained on public internet. They can help you do a task, but they know little about how you came to do it this way. Much of your taste and judgement comes from decisions you made long before you opened a chat. It takes time working with you to understand that.",
  "We are building S3I to learn from those decisions. Say you look at a result and decide the response is sloppy or weak to act on. What we want the model to understand is what made you hesitate. The next time you face a similar decision, it should remember what mattered to you and ask whether it still applies. Your judgement will change with experience, and the model should grow with you.",
  "Thinking about a post-superintelligence world, we see a risk in giving a few model companies control over what intelligence learns about us. Your taste, your values and your judgement are part of your identity. If you spend years teaching a system how you work and one company can take that system away, you depend on that company to use expertise you built yourself.",
  "We want to democratise intelligence for individuals, companies and nations. A company should be able to keep using what its people have taught a model. A nation should be able to build intelligence that understands its languages and reflects the needs of its people. Both should be able to decide for themselves how those systems are used.",
  "Our goal with S3I is to build intelligence that understands your work, stays with you and continues to learn as you do. You should be able to change your mind, take your work in a new direction or move on from the company that built your model, and carry what you have taught it with you.",
];

const person = (name: string, href: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-black underline underline-offset-2">{name}</a>
);

export function ManifestoHeader({ compact = false, id, level = 1 }: { compact?: boolean; id?: string; level?: 1 | 2 }) {
  const H = level === 1 ? "h1" : "h2";
  return (
    <header className={`flex flex-col ${compact ? "gap-1.5 pb-5" : "gap-3 pb-8"}`}>
      <H id={id} className={`m-0 text-balance font-bold leading-[1.1] tracking-[-0.01em] text-black ${compact ? "text-[clamp(26px,2.2vw,34px)]" : "text-[clamp(34px,4.4vw,52px)]"}`}>
        Safe Sustainable Superintelligence for Human Kind
      </H>
      <p className={`m-0 leading-[1.3] text-black ${compact ? "text-[clamp(18px,1.4vw,21px)]" : "text-[clamp(20px,2vw,24px)]"}`}>World beyond scarcity</p>
      <p className="m-0 mt-1 text-[14px] text-neutral-600">
        {person("Siddhant Saxena", "https://x.com/sidgraph")},{" "}
        <time dateTime="2026-12-07">7 December 2026</time>
      </p>
    </header>
  );
}

export function ManifestoBody({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`text-neutral-800 [&_p]:m-0 ${compact ? "text-[15px] leading-[1.55] lg:columns-2 lg:gap-x-10 [&>*+*]:!mt-3" : "flex flex-col gap-5 text-[18px] leading-[1.65]"}`}>
      <p className="font-bold text-black">
        SSSI PBC is a research lab focused on building S3I, a metacognitive system that trains specialised models for the people and organisations they work with. We believe every human has a right to safe and sustainable intelligence.
      </p>
      {BODY.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}

      <aside className={`flex break-inside-avoid flex-col gap-3 ${compact ? "" : "mt-4"}`}>
        <p>
          <span className="font-bold text-black">PS:</span> We are assembling a lean, cracked team of the world’s best engineers and researchers dedicated to focusing on S3I system-3 intelligence. If that’s you, we offer an opportunity to do your life’s work and help solve the most important technical challenge of our age.
        </p>
        <p className="font-bold text-black">Now is the time. Join us.</p>
      </aside>

      <footer className={`flex break-inside-avoid flex-col gap-1 border-t border-black/15 text-[14px] ${compact ? "pt-3.5" : "mt-8 pt-6"}`}>
        <p className="text-black">Safe Sustainable Superintelligence PBC. ©2026</p>
        <p className="text-neutral-600">
          Founded by: {person("Sarthak Kapil", "https://x.com/thesisofsarthak")} and {person("Siddhant Saxena", "https://x.com/sidgraph")}
        </p>
      </footer>
    </div>
  );
}
