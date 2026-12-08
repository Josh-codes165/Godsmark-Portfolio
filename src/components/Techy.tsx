import TechyFlyer1 from "../../public/images/techy1.jpeg";
import TechyFlyer2 from "../../public/images/techy2.jpeg";
import TechyFlyer3 from "../../public/images/techy3.jpeg";
import TechyFlyer4 from "../../public/images/techy4.jpeg";
import { Button, Heading, Reveal, Section } from "./ui";
function Techy() {
  return (
    <Section id="techy" dark className="relative isolate overflow-hidden bg-navy pb-24 pt-32 text-ivory md:pb-32 md:pt-40">
      <Reveal>
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Youth Empowerment Initiative
          </p>

          <Heading
            dark
            eyebrow="Founder & Convener"
            title="Empowering young Africans through TECHY."
          />

          <p className="-mt-5 leading-8 text-ivory/75">
            TECHY is a youth-focused digital empowerment initiative founded by
            Godsmark Chukwudike to help young Africans discover opportunities,
            develop digital skills and participate in the digital economy. What
            began as an online birthday bootcamp has grown into a platform for
            learning, connection and opportunity.
          </p>

          <div className="mt-7 flex flex-wrap gap-10">
            <div>
              <p className="font-display text-3xl font-semibold text-gold">
                1,000+
              </p>
              <p className="mt-1 text-sm text-ivory/60">Participants reached</p>
            </div>

            <div>
              <p className="font-display text-3xl font-semibold text-gold">4</p>
              <p className="mt-1 text-sm text-ivory/60">
                Laptops awarded to participants
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Button href="#contact">Partner With TECHY</Button>
          </div>
        </div>
      </Reveal>

      <div className="mt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Through the editions
            </p>

            <h3 className="mt-2 font-display text-2xl font-semibold text-ivory md:text-3xl">
              Moments from TECHY
            </h3>
          </div>

          <p className="hidden text-sm text-ivory/50 sm:block">
            A journey of learning and empowerment
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {[TechyFlyer1, TechyFlyer2, TechyFlyer3, TechyFlyer4].map(
            (flyer, index) => (
              <Reveal key={index} delay={index * 80}>
                <div className="group overflow-hidden rounded-xl border border-gold/20 bg-navy-deep">
                  <img
                    src={flyer}
                    alt={`TECHY event flyer ${index + 1}`}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </Section>
  );
}

export default Techy;
