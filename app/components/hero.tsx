import { ArrowCurly, Asterisk, Burst, Eye, MarkerCircle, MarkerUnderline, Squiggle, Star } from "./decor";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* corner stickers */}
      <Burst className="pointer-events-none absolute -top-10 -left-10 h-44 w-44 text-yellow opacity-90" />
      <Burst className="pointer-events-none absolute -bottom-16 -right-12 h-56 w-56 text-pink-soft" />

      <div className="mx-auto grid max-w-6xl gap-8 px-5 pt-10 pb-14 lg:grid-cols-12 lg:gap-6 lg:pt-12 lg:pb-16">
        {/* dateline */}
        <div className="lg:col-span-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
            <span className="ink-border bg-cream px-2 py-1">A field guide for professionals who are tired</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">filed under: please be a person</span>
          </div>
        </div>

        {/* headline */}
        <div className="lg:col-span-8">
          <h1 className="font-display text-[54px] leading-[0.95] tracking-[-0.02em] sm:text-[72px] md:text-[88px] lg:text-[92px]">
            <span className="block font-black">Make LinkedIn</span>
            <span className="relative inline-block font-light italic">
              weird
              <MarkerUnderline className="absolute -bottom-2 left-0 h-4 w-full text-pink" />
              <Asterisk className="absolute -right-8 top-1 h-6 w-6 text-blue sm:-right-10 sm:h-8 sm:w-8" />
            </span>
            <span className="block font-black">
              again<span className="text-pink">.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-ink-soft md:text-lg">
            A four-week cohort for the tiny tribe of professionals who would
            rather sound like <em>themselves</em>{" "}
            than sound like a Q3 earnings call. We&apos;ll un-corporate your
            writing, find your voice in the wreckage, and quietly make you the
            most interesting person in your feed.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#signup"
              className="ink-border ink-shadow rotate-[-1.5deg] bg-pink px-5 py-3 font-display text-lg font-black text-paper hover:rotate-0 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
            >
              Save my spot →
            </a>
            <a
              href="#boring"
              className="font-mono text-[13px] uppercase tracking-widest underline decoration-2 underline-offset-4 hover:text-pink"
            >
              or scroll &amp; judge first
            </a>
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              <span className="inline-block h-2 w-2 rounded-full bg-pink blink" />
              cohort two · 7 spots left
            </span>
          </div>
        </div>

        {/* side column: the founder's banner riff + sticker */}
        <aside className="relative lg:col-span-4">
          <div className="wobble ink-border ink-shadow-blue bg-blue p-5 text-paper rotate-[2deg]">
            <p className="font-mono text-[11px] uppercase tracking-widest text-paper/70">
              From the desk of your future self
            </p>
            <p className="mt-3 font-display text-[26px] font-black leading-tight">
              It&apos;s just{" "}
              <span className="italic font-light">content.</span>
            </p>
            <p className="mt-1 font-display text-[26px] font-black leading-tight">
              Relax your <span className="italic font-light">butthole.</span>
            </p>
            <p className="mt-2 font-hand text-2xl text-yellow">
              I mean it. Right now.
            </p>
            <div className="mt-4 flex items-center gap-2 border-t border-paper/30 pt-2 font-mono text-[10px] uppercase tracking-widest text-paper/70">
              <Eye className="h-3 w-6 text-yellow" />
              read by 0 recruiters and 3 actual friends
            </div>
          </div>

          <div className="relative mt-5">
            <ArrowCurly className="absolute -left-10 -top-4 h-12 w-12 -rotate-[20deg] text-ink hidden sm:block" />
            <p className="font-hand text-xl leading-snug text-ink">
              ←&nbsp;this used to be her LinkedIn banner.
              <br />
              now it&apos;s a whole pedagogy.
            </p>
          </div>

          <div className="absolute -right-3 top-4 hidden rotate-[14deg] lg:block">
            <Star className="h-9 w-9 text-pink" />
          </div>
        </aside>

        {/* hairline footer band — single row of facts */}
        <div className="lg:col-span-12">
          <Squiggle className="mb-3 h-3 w-full text-ink/40" />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
            <span>↳ 4 weeks · live · on zoom</span>
            <span>↳ 10 humans only</span>
            <span className="relative">
              <span className="relative z-10">↳ thursdays 12:00 — 1:30 pm et</span>
              <MarkerCircle className="absolute -inset-x-2 -inset-y-1 z-0 text-yellow" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
