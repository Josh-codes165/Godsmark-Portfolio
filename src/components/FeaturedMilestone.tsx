import { site } from "../data/site";
import { Reveal, Section } from "./ui";
import { ArrowRight } from "lucide-react";

function FeaturedMilestone() {
  const milestone = site.featuredMilestone;

  return (
    <Section className="bg-white">
      <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="border-l-2 border-gold pl-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {milestone.eyebrow}
            </p>

            <p className="mt-4 font-display text-3xl font-semibold leading-tight text-navy md:text-4xl">
              {milestone.heading}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-electric">
              {milestone.event}
            </p>

            <p className="mt-4 text-base leading-8 text-navy/75">
              {milestone.text}
            </p>

            <a
              href="#about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-gold"
            >
              Explore my professional journey <ArrowRight size={20} />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}


export default FeaturedMilestone;