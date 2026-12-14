
import { Heading, Section } from "./ui";

const gallery = [
  {
    image: "/images/withpat.jpeg",
    title: "Unchained Africa & Mentorship",
    category: "Thought Leadership",
    description:
      "Presenting Unchained Africa alongside Prof. Pat Utomi—bridging technology, leadership, and conversations on Africa's digital future.",
    className: "lg:col-span-2 lg:row-span-2",
  },
  {
    image: "/images/mamaNike.jpeg",
    title: "Unchained Africa At Nike Art Gallery",
    category: "Great Milestone",
    description:
      "Presenting Unchained Africa to Mama Nike after being adopted by Nike Art Gallery.",
    className: "",
  },
  {
    image: "/images/withanother.jpeg",
    title: "AI & Future of Work",
    category: "Industry Engagements",
    description:
      "Connecting with ecosystem leaders at tech summits focused on equipping young graduates for AI-enabled careers.",
    className: "",
  },
  {
    image: "/images/cci.jpeg",
    title: "Community & Fellowship",
    category: "Values & Network",
    description:
      "Building purposeful relationships rooted in shared values, service, and community impact.",
    className: "",
  },
  {
    image: "/images/many.jpeg",
    title: "Ecosystem & Collaboration",
    category: "Tech Community",
    description:
      "Collaborating with fellow founders, builders, and innovators driving practical tech adoption.",
    className: "",
  },
  {
    image: "/images/discuss.jpeg",
    title: "Strategy & Conversations",
    category: "G-Mark Tech Hub",
    description:
      "Deep-dive sessions turning ideas into actionable digital solutions and community programs.",
    className: "",
  },
];

function Media() {
  return (
    <Section id="media">
      <Heading
        eyebrow="Media & Moments"
        title="A closer look at the journey"
      />

      <p className="-mt-6 mb-10 max-w-2xl leading-7 text-navy/70">
        A collection of moments from Godsmark's work, engagements,
        entrepreneurial journey, youth empowerment initiatives and
        thought-leadership activities.
      </p>

      <div className="grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-3">
        {gallery.map((item) => (
          <article
            key={item.title}
            className={`group relative isolate overflow-hidden rounded-xl bg-navy ${item.className}`}
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/20 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <span className="mb-3 inline-block rounded-full border border-gold/50 bg-navy/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-sm">
                {item.category}
              </span>

              <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                {item.title}
              </h3>

              <p className="mt-2 max-w-md text-sm leading-6 text-white/75">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-navy/10 bg-white p-7 sm:p-9">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Stories & Conversations
          </span>

          <h3 className="mt-3 font-display text-2xl font-semibold text-navy">
            More stories are still being documented.
          </h3>

          <p className="mt-3 leading-7 text-navy/65">
            From conversations about Africa's digital future to community
            initiatives and business milestones, this space will continue
            to grow with verified media features, interviews and
            documented experiences.
          </p>
        </div>
      </div>
    </Section>
  );
}

export default Media;
