import Speak from "../../public/images/tedx.jpeg"
import { site } from "../data/site";
import { Button, Heading, Photo, Reveal, Section } from "./ui";

function Speaking() {
  const s = site.speaking;

  return (
    <Section id="speaking" dark>
      <Heading
        dark
        eyebrow="Speaking & Leadership"
        title="Ideas that move rooms to action"
      />

      <div className="grid gap-10 md:grid-cols-2">
        <Reveal>
          <Photo
            src={Speak}
            alt="Godsmark presenting at an event"
            className="aspect-[4/3] w-full rounded-2xl"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-xl border border-gold/40 p-6">
            <div className="text-xs uppercase tracking-widest text-gold">
              Featured engagement · {s.date}
            </div>

            <h3 className="mt-2 font-display text-2xl">{s.event}</h3>

            <div className="text-ivory/60">
              {s.sub} — {s.organiser}
            </div>

            <p className="mt-3 leading-7 text-ivory/75">{s.text}</p>
          </div>

          <h4 className="mt-8 font-semibold text-gold">Speaking topics</h4>

          <ul className="mt-3 grid gap-2 text-ivory/80 sm:grid-cols-2">
            {s.topics.map((topic) => (
              <li key={topic} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                {topic}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button href="#contact">Invite Me to Speak</Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}


export default Speaking;