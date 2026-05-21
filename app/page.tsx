import { Footer, Marquee, MarqueePink, Masthead } from "./components/chrome";
import { Hero } from "./components/hero";
import { Boring } from "./components/boring";
import { Benefits } from "./components/benefits";
import { Stories } from "./components/stories";
import { Results } from "./components/results";
import { Included } from "./components/details";
import { Faq } from "./components/faq";
import { Signup } from "./components/signup";

export default function Home() {
  return (
    <>
      <Masthead />
      <main>
        <Hero />
        <Marquee />
        <Boring />
        <Benefits />
        <MarqueePink />
        <Stories />
        <Results />
        <Included />
        <Faq />
        <Signup />
      </main>
      <Footer />
    </>
  );
}
