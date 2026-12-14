
import { Button, Reveal } from "../components/ui";
import { site } from "../data/site";
import Image1 from "../../public/images/gmark1.jpeg";
import { Photo } from "./ui";
import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section
      id="top"
     className="relative isolate overflow-hidden bg-navy pb-24 pt-32 text-ivory md:pb-32 md:pt-40"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:grid-cols-[1.15fr_0.85fr] md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="mb-7 flex items-center gap-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-xs">
                {site.title}
              </p>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Building Africa&apos;s Future Through{" "}
              <span className="text-[#c9a24b]">Technology,</span>{" "}
              Entrepreneurship &amp; Purpose.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/85 md:text-lg">
              I&apos;m Godsmark Chukwudike, a technology entrepreneur and
              author passionate about creating opportunities, empowering
              young people and advancing Africa&apos;s development through
              technology, enterprise and knowledge.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="#ventures">Explore My Work</Button>

              <Button href="#contact" variant="outline">
                Invite Me to Speak
              </Button>
            </div>

            <a
              href="#about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-[#c9a24b]"
            >
              Discover My Story <ArrowRight size={20} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <div className="relative overflow-hidden rounded-[1.7rem] border border-white/20 bg-white/10 shadow-2xl">
              <Photo
                src={Image1}
                alt="Godsmark Chukwudike, technology entrepreneur and author"
                className="aspect-[4/5] w-full object-cover object-top"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#07122a]/80 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#c9a24b]">
                  Also known as
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-white">
                  The Computer Doctor.
                </p>
              </div>
            </div>

            <div className="absolute -right-4 top-8 rounded-xl border border-white/20 bg-[#07122a] px-5 py-4 shadow-2xl sm:-right-8">
              <p className="text-[10px] uppercase tracking-widest text-white/60">
                Founder &amp; Convener
              </p>
              <p className="mt-1 text-sm font-semibold text-[#c9a24b]">
                TECHY BOOTCAMP
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;
