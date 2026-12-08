import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Intelligence, Truly Yours — SSSI PBC",
  description: "Introducing System 3 models by SSSI PBC: self-improving AI that trains specialised models of your mind on your own device, and keeps your taste, judgement and creativity in your hands.",
};

const PRINCIPLES = [
  ["Your judgement stays in the loop.", "Your models show their reasoning and their uncertainty. Decisions that matter come back to you, and are never made silently on your behalf."],
  ["It improves by your standard.", "Every round of self-improvement is judged against your own decisions, not a generic benchmark. Better means more like you at your best."],
  ["It sharpens, it doesn’t substitute.", "System 3 succeeds when you think better with your models, and still think well without them."],
  ["Your signature is yours.", "What your models learn about your voice and taste is never pooled to make everyone sound alike, and never used to train anyone else’s models."],
  ["You can see it and shape it.", "Inspect what your models believe about you. Correct them, retrain them, or tell them to forget."],
  ["Your models live with you.", "Your specialised models run on your device, and what they learn from your activity stays there. They belong to you: take them anywhere, or delete them for good."],
];

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="serif mt-16 mb-6 text-[clamp(28px,3vw,36px)] leading-[1.15] text-ink">{children}</h2>;
}

export default function Manifesto() {
  return (
    <article className="wrap pt-[clamp(56px,8vw,112px)] pb-[clamp(80px,10vw,128px)]">
      <div className="mx-auto max-w-[680px]">
        <header className="flex flex-col gap-5 border-b border-rule pb-10">
          <p className="m-0 text-[15px] text-ember-deep">Manifesto</p>
          <h1 className="serif m-0 text-[clamp(44px,6vw,72px)] leading-[1.02] tracking-[-0.015em]">Intelligence, Truly Yours</h1>
          <p className="m-0 text-[clamp(19px,1.6vw,22px)] leading-[1.5] text-ink-3">Introducing System 3 models by SSSI PBC</p>
          <p className="m-0 text-[14px] text-mute">
            <a href="https://x.com/sidgraph" target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-rule underline-offset-4 hover:decoration-ink">Siddhant Saxena</a>
            {" · "}
            <time dateTime="2026-12-07">7 December 2026</time>
          </p>
        </header>

        <div className="flex flex-col gap-6 pt-10 text-[18px] leading-[1.75] text-ink-2 [&_p]:m-0">
          <p className="serif !text-[clamp(24px,2.4vw,30px)] !leading-[1.35] text-ink">The most valuable thing you own is the way you think.</p>
          <p>The instinct that something in a contract is off. The sentence you rewrite eleven times until it finally sounds like you. The odd connection between two ideas no one else would put together. The call you make when the data runs out.</p>
          <p>None of these can be looked up. They are your judgement and your creativity, built over a lifetime of choices, mistakes and taste. They are the part of your intelligence that is most truly yours.</p>
          <p>For a long time, thinking happened in two places. Psychologists describe a fast, intuitive System 1 and a slow, deliberate System 2. Now there is a third. Every day, more of our reasoning happens outside our heads, in conversation with AI.</p>
          <p>Researchers at Wharton have started calling it System 3. They have also named its risk: cognitive surrender, when we adopt a machine’s judgement as our own without noticing the handoff. In their experiments, people who leaned on AI did better when it was right and worse when it was wrong. They also grew more confident, even when it led them astray.</p>
          <p>So the question is no longer whether we will think with machines. It is whose thinking survives the collaboration. When an assistant drafts your essay, whose voice is it? When an agent makes the call, whose judgement was that? After a decade of help, how much of your own mind is left?</p>
          <p>Today’s AI is built to be the same for everyone. It averages. It pulls every writer toward the same sentence and every decision toward the same safe answer. Use it long enough, and you start to sound like it.</p>
          <p className="text-ink">SSSI PBC is building System 3 models for every human: self-improving AI that trains specialised models of your mind on your own device, and keeps your taste, judgement and creativity in your hands.</p>

          <H2>A system that builds your systems</H2>
          <p>We’re building System 3: an intelligence whose specialty is building other models, and improving itself at the job.</p>
          <p>It doesn’t build one general model of you. It trains many small, vertical models, each specialised in one part of your life: how you write, how you code, how you research, how you decide about money.</p>
          <p>Each vertical has two sides. A fast System 1 model carries your instincts: your voice, your defaults, the patterns you spot at a glance. A deliberate System 2 model carries your reasoning: the tradeoffs you weigh, the evidence you demand, the risks you will and won’t take.</p>
          <p>These models live on your device, not in our cloud. With your permission, System 3 learns from everything you do there: the drafts you write, the code you ship, the sources you trust, the calls you make. Your activity is the curriculum, and it never has to leave your machine.</p>
          <p>Then System 3 keeps training, continuously. Every edit, rejected suggestion and override becomes a signal. It finds where a model has drifted from your judgement, retrains it on-device, and evaluates it against your real decisions before the update reaches you.</p>
          <p>And it improves itself along the way. This is the recursive part. System 3 gets better at getting better: which signals matter, when a new specialist is needed, how to learn you faster next time.</p>
          <p>Here is the heart of it: the system improves only through your judgement. Your corrections are its training data. Your disagreements are its best lessons. The more you think for yourself, the better it gets. It is the opposite of cognitive surrender: an AI with every reason to keep you in charge.</p>
          <p>So a year from now, your models hold more than your preferences. They carry your taste, your judgement and your creativity. They draft like you on a good day and catch the mistakes you’d catch if you weren’t tired. When they reach the edge of what they know about you, they ask.</p>

          <H2>Where this leads</H2>
          <p>Today, billions of people share a handful of general models, running in someone else’s data centre. Each is trained on everyone, which means it is tuned to no one. We think that is a stage, not a destination.</p>
          <p>We believe every person will have models of their own: specialised, running on their own devices, trained on their judgement, and improving every day. Intelligence will compound for individuals the way capital compounds for institutions. Ten years of your thinking, kept and sharpened, becomes the most valuable thing you have.</p>
          <p>That future can go two ways. In one, a few companies hold a copy of everyone’s mind and rent it back to them. In the other, the models that learn you belong to you, and make you more capable of being yourself.</p>
          <p className="text-ink">We are building the second.</p>

          <H2>A whetstone, not a ghostwriter</H2>
          <p>A tool can relate to a craft in two ways. A ghostwriter does the work for you, and in time the voice becomes theirs. A whetstone does no cutting at all. It only keeps your edge.</p>
          <p>Most AI today is built as a ghostwriter, because that is what is easiest to measure: tasks done, minutes saved, messages sent. Those metrics quietly reward surrender.</p>
          <p>We are building whetstones. Keeping your intelligence under your control is an engineering constraint for us, not a slogan. In short:</p>
          <ul className="m-0 flex list-none flex-col gap-0 border-t border-rule p-0">
            {PRINCIPLES.map(([lead, rest]) => (
              <li key={lead} className="border-b border-rule py-5">
                <strong className="font-semibold text-ink">{lead}</strong> {rest}
              </li>
            ))}
          </ul>
          <p>The best tools in history made people more capable of being themselves: the pen, the press, the personal computer. AI should be no different.</p>

          <H2>Who we are</H2>
          <p>For decades, the promise of personal computing was augmentation: machines that extend human thought instead of standing in for it. Somewhere along the way, AI began to optimize for replacement. We think that is a mistake, and an avoidable one.</p>
          <p>SSSI PBC builds AI memory systems and adaptive learning platforms. Both taught us the same lesson. A good teacher succeeds when the student no longer needs them. A good System 3 succeeds when you think better, with it or without it.</p>
          <p>We care about three things: agency, originality and judgement. Agency, because a decision should stay with the person who lives with it. Originality, because the world needs more distinct voices, not fewer. Judgement, because it is the one skill no one can afford to outsource.</p>
          <p>We are building for everyone who will spend the rest of their life thinking alongside machines. That is, all of us.</p>

          <H2>What now?</H2>
          <p>Our first System 3 models are opening to early partners. If you are building for writers, students, analysts, or anyone whose thinking is their work, we would love to build with you.</p>
          <p>If you believe your intelligence should stay yours, come help us make it so.</p>

          <footer className="mt-10 flex flex-col gap-1 border-t border-rule pt-8">
            <p className="serif !text-[22px] text-ink">Yours to keep,</p>
            <p className="text-ink">Siddhant and Sarthak</p>
            <p className="text-[15px] text-mute">Founders, SSSI PBC</p>
          </footer>
        </div>
      </div>
    </article>
  );
}
