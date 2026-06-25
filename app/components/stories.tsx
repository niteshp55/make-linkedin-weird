import Image from "next/image";
import cohortIRL from "@/public/1754328377936.jpeg";
import { Heart, MarkerUnderline, Star } from "./decor";

const stories = [
  {
    quote:
      "I now have a stronger sense of voice, confidence to write things I thought were 'too much,' and some incredible new friends who get it. If you've been thinking about joining for next cohort, this is your sign.",
    name: "Romina Massa",
    role: "Recruiter, mostly retired from being normal online",
    rotate: "-rotate-[3deg]",
    color: "bg-cream",
    tape: "bg-yellow/70",
    highlight: "voice",
  },
  {
    quote:
      "Being part of this group gave me so much courage to post. It made me realize — it doesn't have to be perfect, just get it out there. By the end of the month I'd written my best-performing post… and then topped it.",
    name: "AJ Frye",
    role: "CEO of Diana Producer-Type-People",
    rotate: "rotate-[2deg]",
    color: "bg-pink-soft",
    tape: "bg-blue/40",
    highlight: "courage to post",
  },
  {
    quote:
      "This class was just what I needed. I got 10× more impressions and a 205% engagement boost. But more importantly: I stopped being embarrassed by my own writing.",
    name: "Stepan Chong",
    role: "Product designer, formerly a guy who only liked posts",
    rotate: "-rotate-[1.5deg]",
    color: "bg-blue-soft",
    tape: "bg-pink/40",
    highlight: "10× more impressions",
  },
  {
    quote:
      "Jillian is one of the few coaches who not only gives you information, but invests her energy in helping you succeed. If there's something you don't understand, she works with you until you get it. She's a true expert at helping me find my voice.",
    name: "Mike Portz",
    role: "Lawyer. Now a 'lawyer with a side hobby of being readable.'",
    rotate: "rotate-[3deg]",
    color: "bg-yellow",
    tape: "bg-ink/15",
    highlight: "find my voice",
  },
];

function highlightInQuote(quote: string, key: string) {
  const idx = quote.toLowerCase().indexOf(key.toLowerCase());
  if (idx === -1) return <>{quote}</>;
  return (
    <>
      {quote.slice(0, idx)}
      <span className="highlight-yellow">{quote.slice(idx, idx + key.length)}</span>
      {quote.slice(idx + key.length)}
    </>
  );
}

export function Stories() {
  return (
    <section id="stories" className="relative overflow-hidden border-t-2 border-ink bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              Section 03 · Evidence Submitted
            </p>
            <h2 className="mt-4 font-display text-[56px] font-black leading-[0.92] tracking-tight sm:text-[80px] md:text-[96px]">
              Real humans.{" "}
              <span className="relative inline-block italic font-light">
                Real receipts.
                <MarkerUnderline className="absolute -bottom-1 left-0 h-3 w-full text-blue" />
              </span>
            </h2>
            <p className="mt-6 max-w-md font-hand text-2xl text-pink">
              no faceless avatars, no &ldquo;industry leader&rdquo; bios. these
              are people you could meet at a brunch — and that&apos;s them, by
              the way. an actual cohort, off the timeline.
            </p>
          </div>

          {/* big taped polaroid — a cohort, in the wild */}
          <figure className="relative mx-auto w-full max-w-md rotate-[2deg] ink-border ink-shadow bg-cream p-4 pb-5 lg:col-span-6">
            <span
              className="absolute -top-5 left-1/2 h-9 w-36 -translate-x-1/2 -rotate-2 bg-pink/40 ink-border"
              aria-hidden="true"
            />
            <Image
              src={cohortIRL}
              alt="A group of Make LinkedIn Weird cohort members out together, laughing"
              placeholder="blur"
              sizes="(max-width: 1024px) 92vw, 470px"
              className="block h-auto w-full ink-border"
            />
            <figcaption className="mt-4 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              <span>cohort one · off the timeline</span>
              <Star className="h-5 w-5 -rotate-12 text-pink" />
            </figcaption>
          </figure>
        </div>

        {/* polaroid wall */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((s, i) => (
            <figure
              key={s.name}
              className={`relative ${s.rotate} ink-border ink-shadow ${s.color} p-5 pb-3 ${
                i % 2 === 0 ? "lg:translate-y-3" : "lg:-translate-y-2"
              }`}
            >
              {/* tape */}
              <span
                className={`absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 ${s.tape}`}
                aria-hidden="true"
              />
              {/* avatar disc */}
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-paper font-display text-xl font-black">
                  {s.name
                    .split(" ")
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <p className="font-display text-lg font-black leading-tight">
                    {s.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                    {s.role}
                  </p>
                </div>
              </div>
              <blockquote className="font-sans text-base leading-relaxed text-ink">
                <span className="mr-1 font-display text-3xl italic font-light leading-none text-pink">
                  &ldquo;
                </span>
                {highlightInQuote(s.quote, s.highlight)}
                <span className="ml-1 font-display text-3xl italic font-light leading-none text-pink">
                  &rdquo;
                </span>
              </blockquote>
              <figcaption className="mt-3 flex items-center justify-between border-t border-ink/20 pt-2 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                <span>Cohort One</span>
                <span className="flex items-center gap-1">
                  {i === 0 && <Star className="h-3 w-3 text-pink" />}
                  {i === 3 && <Heart className="h-3 w-3 text-pink" />}
                  Submitted as evidence
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
