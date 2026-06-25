import Image from "next/image";
import jillianPortrait from "@/public/1547859164785.jpeg";
import { ArrowCurly, MarkerCircle, MarkerUnderline, Squiggle, Star } from "./decor";

const included = [
  { t: "Four-week guided cohort", d: "Live, on Zoom, with a real human watching your face." },
  { t: "Weekly writing exercises", d: "Specific. Not 'go journal.' Things like 'write the post you'd be most embarrassed to publish, then publish it.'" },
  { t: "Private WhatsApp group", d: "Where we read each other's drafts at midnight and tell the truth, gently." },
  { t: "Accountability partner", d: "We pair you up. They will text you. You will post." },
  { t: "Lifetime access to materials", d: "PDFs, prompts, frameworks, recordings. You keep the whole library." },
  { t: "1:1 coaching add-on (optional)", d: "If you want Jillian's eyes on your stuff personally. Most don't need it. Some live for it." },
];

export function Included() {
  return (
    <section className="relative border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* what's included */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              Section 05 · The Inventory
            </p>
            <h2 className="mt-4 font-display text-[52px] font-black leading-[0.92] tracking-tight sm:text-[72px]">
              What&apos;s actually{" "}
              <span className="relative inline-block italic font-light">
                in the box
                <MarkerUnderline className="absolute -bottom-1 left-0 h-3 w-full text-pink" />
              </span>
              .
            </h2>
            <p className="mt-4 max-w-lg font-sans text-lg leading-relaxed text-ink-soft">
              This isn&apos;t another &ldquo;course you&apos;ll never finish.&rdquo;
              It&apos;s an intimate, ten-person experience designed to actually
              get you posting. There is no pdf you download and forget about.
            </p>

            {/* meet your guide */}
            <div className="mt-8 flex flex-col items-start gap-6 ink-border ink-shadow bg-cream p-5 rotate-[-0.6deg] sm:flex-row sm:items-center">
              <figure className="relative w-40 flex-none rotate-[-2deg] ink-border bg-paper p-2 pb-3 sm:w-52">
                <span
                  className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-yellow/70"
                  aria-hidden="true"
                />
                <Image
                  src={jillianPortrait}
                  alt="Jillian Richardson, founder and instructor, laughing"
                  placeholder="blur"
                  sizes="(max-width: 640px) 160px, 208px"
                  className="block h-auto w-full ink-border"
                />
              </figure>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                  Your guide for 4 weeks
                </p>
                <p className="mt-1 font-display text-4xl font-black leading-none">
                  Jillian.
                </p>
                <p className="mt-3 font-hand text-2xl leading-tight text-pink">
                  the &ldquo;real human watching your face&rdquo; — that&apos;s
                  her. on Zoom. every Thursday.
                </p>
              </div>
            </div>

            <ul className="mt-10 space-y-5">
              {included.map((it, i) => (
                <li key={it.t} className="flex items-start gap-4">
                  <span className="mt-1 inline-grid h-7 w-7 flex-none place-items-center rounded-full border-2 border-ink bg-yellow font-display text-sm font-black">
                    ✓
                  </span>
                  <div>
                    <p className="font-display text-2xl font-black leading-tight">
                      {it.t}
                      {i === 2 && (
                        <span className="ml-3 inline-block rotate-[-4deg] ink-border bg-pink px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-paper">
                          the favorite
                        </span>
                      )}
                    </p>
                    <p className="mt-1 font-sans text-base text-ink-soft">{it.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* details flyer */}
          <aside id="details" className="lg:col-span-5">
            <div className="relative ink-border ink-shadow bg-pink p-8 text-paper rotate-[-1.2deg]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-paper/80">
                The Fine Print (it&apos;s not that fine)
              </p>
              <h3 className="mt-3 font-display text-5xl font-black leading-[0.92]">
                Course Details.
              </h3>
              <Squiggle className="mt-4 h-3 w-32 text-paper/70" />

              <dl className="mt-6 space-y-5 font-sans">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-paper/70">Length</dt>
                  <dd className="font-display text-2xl font-black">4 weeks · on Zoom</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-paper/70">Next cohort</dt>
                  <dd className="font-display text-2xl font-black">Thursdays · July 9 → 30</dd>
                  <dd className="font-display text-xl font-light italic">12:00 — 1:30 PM ET</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-paper/70">Cohort size</dt>
                  <dd className="font-display text-2xl font-black">
                    10 humans <span className="font-light italic">that&apos;s it</span>
                  </dd>
                </div>
                <div className="relative">
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-paper/70">Investment</dt>
                  <dd className="font-display text-5xl font-black leading-none">
                    $900
                  </dd>
                  <dd className="mt-1 font-display text-base italic">plus optional 1:1 add-ons</dd>
                  <span className="absolute -right-3 -top-2 rotate-[10deg]">
                    <Star className="h-10 w-10 text-yellow" />
                  </span>
                </div>
              </dl>

              <p className="mt-8 border-t border-paper/30 pt-4 font-hand text-2xl text-yellow leading-snug">
                the more you pay for bad LinkedIn content, the more we&apos;ll
                gently scoff at you. so let&apos;s just do this instead.
              </p>

              <a
                href="#signup"
                className="mt-6 inline-block ink-border bg-paper px-5 py-3 font-mono text-[12px] font-bold uppercase tracking-widest text-ink hover:bg-yellow"
              >
                save my spot →
              </a>
            </div>

            <div className="relative mt-6 hidden md:block">
              <ArrowCurly className="absolute -left-2 top-0 h-16 w-16 -rotate-12 text-ink" />
              <p className="ml-16 font-hand text-2xl text-ink">
                yes that&apos;s the whole price.
                <br />
                no &ldquo;limited time bonus&rdquo; nonsense.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
