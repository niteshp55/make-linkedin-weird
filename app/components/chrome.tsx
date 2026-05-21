import { Asterisk, Star } from "./decor";

export function Masthead() {
  return (
    <header className="border-b-2 border-ink bg-paper">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3.5">
        <a href="#top" className="group flex items-center gap-2">
          <Asterisk className="h-5 w-5 text-pink" />
          <span className="font-display text-[24px] font-black leading-none tracking-tight text-ink group-hover:text-pink">
            Make LinkedIn{" "}
            <span className="italic font-light text-pink">Weird</span>
            <span className="text-pink">.</span>
          </span>
          <span className="ml-3 hidden border-l-2 border-ink/30 pl-3 font-mono text-[10px] uppercase tracking-widest text-ink-soft lg:inline">
            Issue №01 · Cohort Two
          </span>
        </a>
        <ul className="hidden items-center gap-7 font-mono text-[12px] uppercase tracking-widest md:flex">
          <li>
            <a href="#boring" className="hover:text-pink">
              Why
            </a>
          </li>
          <li>
            <a href="#benefits" className="hover:text-pink">
              What you get
            </a>
          </li>
          <li>
            <a href="#stories" className="hover:text-pink">
              Receipts
            </a>
          </li>
          <li>
            <a href="#faq" className="hover:text-pink">
              FAQ
            </a>
          </li>
        </ul>
        <a
          href="#signup"
          className="ink-border ink-shadow-pink rotate-[-2deg] bg-yellow px-3 py-2 font-mono text-[12px] font-bold uppercase tracking-widest hover:rotate-0 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
        >
          Save my spot →
        </a>
      </nav>
    </header>
  );
}

export function Marquee() {
  const phrases = [
    "It's just content.",
    "Relax your butthole.",
    "I mean it. Right now.",
    "Stop sounding like a press release.",
    "You're not LinkedIn-official, you're a person.",
    "Yes, weird. As in: you.",
    "Cringe is a feature, not a bug.",
  ];
  const line = phrases.join("   ✺   ");
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-ink py-3 text-paper">
      <div className="marquee-track flex whitespace-nowrap font-display text-[28px] font-black italic">
        <span className="px-6">{line}</span>
        <span className="px-6">{line}</span>
        <span className="px-6" aria-hidden="true">
          {line}
        </span>
      </div>
    </div>
  );
}

export function MarqueePink() {
  const phrases = [
    "10 humans per cohort",
    "4 weeks on zoom",
    "no jargon allowed",
    "no thought-leaders allowed either",
    "we read your drafts out loud",
    "we laugh with you not at you. mostly.",
  ];
  const line = phrases.join("   ♥   ");
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-pink py-2 text-paper">
      <div className="marquee-track-rev flex whitespace-nowrap font-mono text-[13px] font-bold uppercase tracking-widest">
        <span className="px-6">{line}</span>
        <span className="px-6">{line}</span>
        <span className="px-6" aria-hidden="true">
          {line}
        </span>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-black leading-tight">
            Make LinkedIn <span className="italic font-light text-pink">Weird</span>
            <span className="text-pink">.</span>
          </p>
          <p className="mt-3 max-w-sm font-sans text-sm text-paper/80">
            A four-week cohort run by humans, in real time, for the small handful
            of professionals who would genuinely like to stop posting like a
            chatbot.
          </p>
          <p className="mt-6 font-hand text-2xl text-yellow">
            ok. that&apos;s the end of the website. you can close the tab now.
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-paper/60">
            The Course
          </p>
          <ul className="mt-3 space-y-1.5 font-sans text-sm">
            <li><a href="#boring" className="hover:text-yellow">Why bother</a></li>
            <li><a href="#benefits" className="hover:text-yellow">What you get</a></li>
            <li><a href="#stories" className="hover:text-yellow">Receipts</a></li>
            <li><a href="#details" className="hover:text-yellow">The fine print</a></li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-paper/60">
            Boring required stuff
          </p>
          <ul className="mt-3 space-y-1.5 font-sans text-sm">
            <li><a href="#" className="hover:text-yellow">Terms (the ones lawyers wrote)</a></li>
            <li><a href="#" className="hover:text-yellow">Privacy (we collect emails. that&apos;s it.)</a></li>
            <li><a href="#" className="hover:text-yellow">Refunds (if it sucks, you get money)</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 font-mono text-[11px] uppercase tracking-widest text-paper/60">
          <span>© {new Date().getFullYear()} Make LinkedIn Weird</span>
          <span className="flex items-center gap-2">
            <Star className="h-3 w-3 text-yellow" /> Not affiliated with LinkedIn. Obviously.
          </span>
          <span>Built on cream paper &amp; spite</span>
        </div>
      </div>
    </footer>
  );
}
