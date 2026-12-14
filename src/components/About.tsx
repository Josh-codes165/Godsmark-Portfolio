import Image from "../../public/images/gmark.jpeg";
import { site } from "../data/site";
import { Heading, Photo, Reveal, Section } from "./ui";
import Godsmark from "../../public/images/g1.jpeg";

function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <Photo
            src={Image}
            alt="Godsmark Chukwudike portrait"
            className="aspect-[4/5] w-full rounded-2xl"
          />
        </Reveal>

        <Reveal delay={100}>
          <Heading
            eyebrow="About"
            title="Technology that makes possibilities greater"
          />

          {site.intro.map((paragraph) => (
            <p
              key={paragraph}
              className="mb-4 text-lg leading-relaxed text-navy/80"
            >
              {paragraph}
            </p>
          ))}

          <blockquote className="mt-8 border-l-2 border-gold pl-5 font-display text-xl italic text-navy">
            “{site.quotes[0]}”
          </blockquote>
        </Reveal>
      </div>

      <div className="mt-20">
        <Reveal>
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              The journey so far
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-navy md:text-4xl">
              From practical experience to purposeful enterprise.
            </h3>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {site.journey.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <div className="h-full rounded-xl border border-navy/10 bg-white p-6">
                <div className="font-display text-sm text-gold">
                  0{index + 1}
                </div>

                <h3 className="mt-1 font-display text-xl font-semibold text-navy">
                  {item.title}
                </h3>

                <p className="mt-2 leading-7 text-navy/70">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* VarsityMentor story */}

      <div className="mt-20 overflow-hidden rounded-2xl bg-navy p-8 text-ivory md:p-12">
        <div className="grid items-start gap-10 md:grid-cols-[1fr_0.85fr]">
          <Reveal delay={200}>
            <div className="md:sticky md:top-24 ">
              <div className="overflow-hidden rounded-xl border border-white/10">
                <img
                  src={Godsmark}
                  alt="Godsmark Chukwudike at the Africa Tech Exposure Summit"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>

              <p className="mt-4 text-sm font-medium text-ivory/80">
                From learning to thought leadership
              </p>

              <p className="mt-1 text-xs text-ivory/45">
                VarsityMentor · 2024–2026
              </p>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  {site.varsityMentor.eyebrow}
                </p>

                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
                  {site.varsityMentor.title}
                </h3>

                <p className="mt-4 text-sm uppercase tracking-widest text-ivory/50">
                  {site.varsityMentor.period}
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-8">
                {site.varsityMentor.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mb-4 leading-8 text-ivory/75">
                    {paragraph}
                  </p>
                ))}

                <div className="mt-8 border-t border-gold/30 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Thought leadership influence
                  </p>

                  <p className="mt-3 font-display text-xl font-semibold">
                    {site.varsityMentor.mentor}
                  </p>

                  <p className="mt-2 text-sm leading-7 text-ivory/65">
                    {site.varsityMentor.mentorDescription}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Vision and mission */}

      <div className="mt-16 grid gap-8 rounded-2xl bg-navy-deep p-8 text-ivory md:grid-cols-2 md:p-12">
        <div>
          <h3 className="font-display text-xl text-gold">Vision</h3>
          <p className="mt-3 leading-7 text-ivory/80">{site.vision}</p>
        </div>

        <div>
          <h3 className="font-display text-xl text-gold">Mission</h3>
          <p className="mt-3 leading-7 text-ivory/80">{site.mission}</p>
        </div>

        <div className="grid gap-5 border-t border-gold/30 pt-8 sm:grid-cols-2 md:col-span-2 md:grid-cols-3">
          {site.values.map(([title, description]) => (
            <div key={title}>
              <div className="font-semibold">{title}</div>
              <div className="mt-1 text-sm leading-6 text-ivory/70">
                {description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default About;
