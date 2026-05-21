import { ArrowCurly, FakeChart, MarkerUnderline } from "./decor";

export function Results() {
  return (
    <section className="relative border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              Section 04 · The Line Graphs
            </p>
            <h2 className="mt-4 font-display text-[56px] font-black leading-[0.92] tracking-tight sm:text-[80px] md:text-[96px]">
              Don&apos;t take our word.{" "}
              <span className="relative inline-block italic font-light">
                Take the line graphs.
                <MarkerUnderline className="absolute -bottom-1 left-0 h-3 w-full text-pink" />
              </span>
            </h2>
          </div>
          <p className="max-w-sm font-sans text-base leading-relaxed text-ink-soft">
            Real LinkedIn analytics from real cohort participants who, four
            weeks earlier, had genuinely never posted before. The graphs
            don&apos;t lie. Mostly.
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <FakeChart label="Impressions · @romina" trend="up" />
            <p className="absolute -top-4 left-3 rotate-[-4deg] font-hand text-xl text-pink">
              week 2 — &ldquo;the embarrassing one&rdquo;
            </p>
          </div>
          <div className="relative lg:translate-y-4">
            <FakeChart label="Reactions · @aj" trend="spike" />
            <p className="absolute -bottom-5 right-3 rotate-[3deg] font-hand text-xl text-blue">
              best-performing post ever ↑
            </p>
          </div>
          <div className="relative">
            <FakeChart label="Profile views · @stepan" trend="up" />
            <ArrowCurly className="absolute -right-6 -top-6 hidden h-14 w-14 text-pink lg:block" />
          </div>
          <div className="relative lg:translate-y-2">
            <FakeChart label="DMs from strangers · @mike" trend="wobble" />
            <p className="absolute -bottom-5 left-2 rotate-[-3deg] font-hand text-xl text-pink">
              ← these are now real friends
            </p>
          </div>
        </div>

        <p className="mt-12 max-w-2xl font-display text-2xl italic leading-snug text-ink-soft md:text-3xl">
          Note: graphs are stylized but the numbers are real. We can&apos;t
          paste your friends&apos; analytics dashboards on the internet.
          That would be{" "}
          <span className="not-italic font-black highlight-yellow">rude.</span>
        </p>
      </div>
    </section>
  );
}
