import { site } from "../data/site";
import { Heading, Reveal, Section } from "./ui";
function Services() {
  return (
    <Section id="services">
      <Heading eyebrow="What I Do" title="Services & expertise" />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {site.services.map((service, index) => (
          <Reveal key={service.group} delay={index * 60}>
            <div className="h-full rounded-xl border border-navy/10 bg-white p-6">
              <h3 className="font-display text-xl font-semibold">
                {service.group}
              </h3>

              <ul className="mt-4 space-y-2 text-navy/75">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}


export default Services;