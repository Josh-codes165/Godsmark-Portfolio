
import book from "../../public/images/unchained1.jpeg";
import { site } from "../data/site";
import { Button, Heading, Photo, Reveal, Section } from "./ui";
import { ArrowRight } from "lucide-react";

function Book() {
  const b = site.book;

  return (
    <Section id="book" className="bg-white">
      <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Book cover */}
        <Reveal>
          <div className="mx-auto w-full max-w-md">
            <Photo
              src={book}
              alt={`${b.title} book cover`}
              className="aspect-[2/3] w-full rounded-lg object-contain shadow-2xl"
            />
          </div>
        </Reveal>

        {/* Book information */}
        <Reveal delay={100}>
          <Heading eyebrow="Author" title={b.title} />

          <p className="-mt-6 mb-2 text-lg italic text-electric">
            {b.subtitle}
          </p>

          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-gold">
            {b.tagline}
          </p>

          {b.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mb-4 leading-7 text-navy/75">
              {paragraph}
            </p>
          ))}

          <p className="mt-6 rounded-lg bg-navy p-5 text-lg text-ivory">
            {b.message}
          </p>

          <div className="mt-8 border-l-2 border-gold bg-ivory p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {b.featuredNote.eyebrow}
            </p>

            <h3 className="mt-2 text-xl font-semibold text-navy">
              {b.featuredNote.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-navy/70">
              {b.featuredNote.text}
            </p>
          </div>

          <div className="mt-6">
            {b.purchaseUrl ? (
              <Button
                href={b.purchaseUrl}
                variant="navy"
                target="_blank"
                rel="noreferrer"
              >
                Get the Book
              </Button>
            ) : (
              <a
                href="https://selar.com/h133772722"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-navy hover:text-gold flex items-center gap-2"
              >
                GET THE BOOK <ArrowRight size={12}/>
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export default Book;
