import { site } from "../data/site";
import { Heading, Reveal, Section } from "./ui";
import { ArrowRight } from "lucide-react";
import laptop from "../../public/images/laptop.jpeg"
import unchained from "../../public/images/unchainedAfrica.jpeg"
import techy4 from "../../public/images/techy4.jpeg"

function Ventures() {
  return (
    <Section id="ventures" dark className="relative isolate overflow-hidden bg-navy pb-24 pt-32 text-ivory md:pb-32 md:pt-40">
      <Heading
        dark
        eyebrow="Ventures & Initiatives"
        title="Three expressions of one purpose"
      />

      
<div className="grid gap-6 md:grid-cols-3">
  {site.ventures.map((venture, index) => (
    <Reveal key={venture.name} delay={index * 100}>
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gold/30 bg-navy-deep/70">
        {/* Venture image */}
        <div className="overflow-hidden">
          <img
            src={
              venture.name === "G-Mark Tech Hub"
                ? laptop
                : venture.name === "TECHY"
                  ? techy4
                  : unchained
            }
            alt={venture.name}
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Venture details */}
        <div className="flex flex-1 flex-col p-7">
          <div className="text-xs uppercase tracking-widest text-electric">
            {venture.role}
          </div>

          <h3 className="mt-2 font-display text-2xl">
            {venture.name}
          </h3>

          <p className="mt-3 flex-1 leading-7 text-ivory/70">
            {venture.text}
          </p>

          {venture.url ? (
            <a
              href={venture.url}
              target={venture.url.startsWith("#") ? undefined : "_blank"}
              rel="noreferrer"
              className="mt-6 flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
            >
              {venture.cta}
              <ArrowRight size={20} />
            </a>
          ) : (
            <span className="mt-6 text-sm text-ivory/40">
              Website link coming soon
            </span>
          )}
        </div>
      </div>
    </Reveal>
  ))}
</div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {site.initiatives.map((initiative) => (
          <div
            key={initiative.name}
            className="rounded-lg border border-ivory/10 p-5"
          >
            <div className="font-semibold text-gold">{initiative.name}</div>
            <p className="mt-1 text-sm leading-6 text-ivory/70">
              {initiative.text}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default Ventures;
