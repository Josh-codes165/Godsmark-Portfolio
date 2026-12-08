import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import FeaturedMilestone from "./components/FeaturedMilestone";
import About from "./components/About";
import Ventures from "./components/Ventures";
import Services from "./components/Services";
import Techy from "./components/Techy";
import Book from "./components/Book";
import Speaking from "./components/Speaking";
import Media from "./components/Media";
import Contact from "./components/Contact";



export default function App() {
  return (
    <>
      <Nav />

      <main>
        <Hero />
        <Stats />
        <FeaturedMilestone />
        <About />
        <Ventures />
        <Services />
        <Techy />
        <Book />
        <Speaking />
        <Media />
        <Contact />
      </main>

      <footer className="bg-navy-deep px-5 py-8 text-center text-sm text-ivory/60">
        <p className="font-display text-ivory">
          “Building Africa&apos;s future through technology, entrepreneurship
          and purposeful innovation.”
        </p>

        <p className="mt-2">
          © {new Date().getFullYear()} Godsmark Chukwudike · Computer Doctor
        </p>
      </footer>
    </>
  );
}