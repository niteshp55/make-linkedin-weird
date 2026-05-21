import { MarkerUnderline } from "./decor";

const faqs = [
  {
    q: "What does 'weird' even mean?",
    a: "Specific. Honest. Sounds like you and not like a chatbot trained on press releases. We don't mean 'wear a costume' weird — we mean 'stop sanding off everything that makes you you' weird. (Yes, there is a difference. We'll show you.)",
  },
  {
    q: "Can I expense this through my company's L&D budget?",
    a: "Probably, yes. We'll send you a real invoice with a real EIN and a real description that says 'professional development.' Several people have done this. Nobody has been fired for it. Yet.",
  },
  {
    q: "Is this course right for me if I'm just starting on LinkedIn?",
    a: "Especially yes. It is much easier to learn a voice from scratch than to un-learn the corporate one you've been performing for fifteen years. (Sorry, fifteen-years-in people. We love you. We're still going to make you unlearn things.)",
  },
  {
    q: "Do I have to post every day to see results?",
    a: "God, no. We'd rather you post one thing a week that you actually meant than seven things a week that you didn't. Cadence is a downstream problem; voice is the upstream one.",
  },
  {
    q: "What if I'm in a 'boring' industry?",
    a: "There is no such thing as a boring industry. There are only people who haven't found the weird, specific, interesting thing about their industry yet. We do that on purpose in week two.",
  },
  {
    q: "Will this help me get clients / job opportunities?",
    a: "It very often does — but as a side-effect of sounding more like yourself, not as the goal. If your only goal is leads, please go buy a different course; that one's not us and we'll just annoy each other.",
  },
  {
    q: "How much time will this actually take each week?",
    a: "Roughly 90 minutes live, plus 1–2 hours of writing on your own time. If you can find time to scroll, you can find time to do this.",
  },
  {
    q: "What if I can't make one of the live calls?",
    a: "We record everything and post it within 24 hours. The WhatsApp group will not let you ghost. You will, in fact, be missed.",
  },
  {
    q: "What if I join and realize this isn't for me?",
    a: "Full refund inside the first week, no eye contact required. We'd rather have nine people who want to be there than ten people who don't.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative border-t-2 border-ink bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              Section 06 · The Q&amp;A Column
            </p>
            <h2 className="mt-4 font-display text-[56px] font-black leading-[0.92] tracking-tight sm:text-[80px] md:text-[96px]">
              Questions{" "}
              <span className="relative inline-block italic font-light">
                you have
                <MarkerUnderline className="absolute -bottom-1 left-0 h-3 w-full text-pink" />
              </span>
              .
            </h2>
          </div>
          <p className="max-w-md font-hand text-2xl text-blue">
            answers we have. mostly. some of them are jokes.
          </p>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {faqs.map((f, i) => (
            <div key={f.q} className="border-l-2 border-ink pl-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                Q · {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 font-display text-2xl font-black leading-tight">
                {f.q}
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink">
                <span className="mr-2 font-mono text-[11px] font-bold uppercase tracking-widest text-pink">
                  A
                </span>
                {f.a}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-16 font-hand text-3xl text-pink">
          got a question we didn&apos;t answer?
          <br />
          email us and we&apos;ll add it. that&apos;s how this list grew.
        </p>
      </div>
    </section>
  );
}
