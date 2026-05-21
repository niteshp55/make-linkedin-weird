import { ArrowCurly, Heart, MarkerCircle, MarkerUnderline, Star } from "./decor";

const items = [
  {
    n: "01",
    kicker: "the voice thing",
    title: "Find a voice that sounds like the way you actually talk.",
    body: "No AI ghosts. No 'as a leader in the space.' You'll write the way you'd describe your job to a friend at a bar who is one drink in and listening.",
    margin: "← yes this is the whole thing",
    accent: "pink" as const,
  },
  {
    n: "02",
    kicker: "the unstucking",
    title: "Get un-blocked. Permanently. Like a plumber for your draft folder.",
    body: "Frameworks for hooks, structures for stories, exercises for shaking ideas loose. No pretending writer's block doesn't exist — actual tools for when it shows up.",
    margin: "we do this in week one",
    accent: "blue" as const,
  },
  {
    n: "03",
    kicker: "the receipts",
    title: "Build real connections, not a follower number.",
    body: "We'll teach you how to talk to one person and accidentally reach a thousand. Strangers will DM you to say 'this is exactly what I needed.' That is the whole game.",
    margin: "this part is the fun part",
    accent: "yellow" as const,
  },
  {
    n: "04",
    kicker: "the audience un-pleasing",
    title: "Stop optimizing for people who were never going to like you anyway.",
    body: "The algorithm wants you generic. Your taste wants you specific. We'll help you side with your taste. It pays better in the long run, we promise.",
    margin: "spicy. we know.",
    accent: "pink" as const,
  },
  {
    n: "05",
    kicker: "the standout",
    title: "Make posts that are physically impossible to scroll past.",
    body: "Not because they shout. Because they sound like a human noticed something specific and bothered to say it out loud. That's the whole trick. We just give you the reps.",
    margin: "← the actual cheat code",
    accent: "blue" as const,
  },
  {
    n: "06",
    kicker: "the joy thing",
    title: "Like writing again. Actually. Without the dread.",
    body: "Most professionals hate writing because they've only ever written for performance reviews. We re-introduce you to writing as a thing you do because it feels good.",
    margin: "this is the sneaky benefit",
    accent: "yellow" as const,
  },
];

const accents: Record<"pink" | "blue" | "yellow", string> = {
  pink: "text-pink",
  blue: "text-blue",
  yellow: "text-ink bg-yellow",
};

export function Benefits() {
  return (
    <section id="benefits" className="relative border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20">
        {/* header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              Section 02 · The Good News
            </p>
            <h2 className="mt-4 font-display text-[56px] font-black leading-[0.92] tracking-tight sm:text-[80px] md:text-[96px]">
              What you{" "}
              <span className="relative inline-block italic font-light">
                actually
                <MarkerUnderline className="absolute -bottom-1 left-0 h-3 w-full text-pink" />
              </span>{" "}
              learn.
            </h2>
            <p className="mt-4 max-w-prose font-sans text-lg leading-relaxed text-ink-soft">
              Not a list of vibes. A list of things that happen to you over
              four weeks. Some of them will feel embarrassing. That&apos;s how
              you know they&apos;re working.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="relative">
              <div className="ink-border bg-cream px-4 py-2 font-hand text-2xl text-ink rotate-[-3deg]">
                psst — read #04 carefully
              </div>
              <ArrowCurly className="absolute -bottom-12 left-10 h-16 w-16 text-pink" />
            </div>
          </div>
        </div>

        {/* asymmetric numbered list */}
        <ol className="mt-14 grid gap-8 lg:grid-cols-12">
          {items.map((it, i) => {
            // 6 items, 3 rows: 7+5, 5+7, 6+6
            const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6"];
            const span = spans[i];
            const offset =
              i % 3 === 0 ? "" : i % 3 === 1 ? "lg:translate-y-6" : "lg:-translate-y-2";
            return (
              <li
                key={it.n}
                className={`relative ${span} ${offset} ink-border bg-cream p-6 md:p-8`}
              >
                <div className="flex items-start gap-5">
                  <span
                    className={`font-display text-7xl font-black leading-none ${
                      it.accent === "yellow" ? "text-ink" : accents[it.accent]
                    }`}
                  >
                    {it.n}
                  </span>
                  <div className="flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                      {it.kicker}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-black leading-snug md:text-[28px]">
                      {it.title}
                    </h3>
                    <p className="mt-3 font-sans text-base leading-relaxed text-ink-soft">
                      {it.body}
                    </p>
                    <p className="mt-4 font-hand text-xl text-pink">
                      {it.margin}
                    </p>
                  </div>
                </div>
                {it.n === "06" && (
                  <Heart className="absolute -right-3 -top-3 h-7 w-7 text-pink" />
                )}
                {it.n === "03" && (
                  <Star className="absolute -right-3 -top-3 h-7 w-7 text-yellow" />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
