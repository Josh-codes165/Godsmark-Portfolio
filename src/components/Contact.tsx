import { useState, type FormEvent } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { siInstagram, siFacebook, siYoutube, siX } from "simple-icons/icons";
import type { SimpleIcon } from "simple-icons";

import { site } from "../data/site";
import { Heading, Section } from "./ui";

const email = "yourcomputerdoctor23@gmail.com";

type Social =
  | { name: string; url: string; type: "fontawesome"; icon: IconDefinition }
  | { name: string; url: string; type: "simple"; icon: SimpleIcon };

const socials: Social[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/godsmark-chukwudikeycd",
    icon: faLinkedin,
    type: "fontawesome",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/godsmark.chukwudike?bqrl=eTdiN3gxZ2szMzhl",
    icon: siInstagram,
    type: "simple",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1Cm3Y4fF6m/",
    icon: siFacebook,
    type: "simple",
  },
  {
    name: "YouTube",
    url: "", // TODO: add channel URL
    icon: siYoutube,
    type: "simple",
  },
  {
    name: "X",
    url: "https://x.com/Tech_Bishop",
    icon: siX,
    type: "simple",
  },
];

const fieldClass =
  "w-full rounded-lg border border-navy/15 bg-ivory px-4 py-3 text-sm outline-none transition focus:border-gold";

function SocialIcon({ social }: { social: Social }) {
  if (social.type === "fontawesome") {
    return <FontAwesomeIcon icon={social.icon} className="h-5 w-5" />;
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d={social.icon.path} />
    </svg>
  );
}

function Contact() {
  const [name, setName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState("");
  const [message, setMessage] = useState("");

  const visibleSocials = socials.filter((s) => s.url.trim() !== "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `${enquiryType || "Website enquiry"} from ${name}`,
    );

    const body = encodeURIComponent(
      `Hello Godsmark,\n\n${message}\n\nName: ${name}\nEmail: ${visitorEmail}\nEnquiry type: ${enquiryType}`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <Section id="contact" dark>
      <Heading
        dark
        eyebrow="Get in Touch"
        title="Let's create something meaningful."
      />

      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Contact information */}
        <div>
          <p className="max-w-lg leading-8 text-white/70">
            Whether you are interested in a speaking engagement, a partnership,
            technology solutions or youth development, I would be glad to hear
            from you.
          </p>

          <div className="mt-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Email
            </p>

            <a
              href={`mailto:${email}`}
              className="mt-3 inline-flex flex-wrap items-center gap-3 break-all text-lg font-medium text-white transition-colors hover:text-gold sm:text-xl"
            >
              <Mail size={20} className="text-gold" />
              {email}
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Connect on social media
            </p>

            {visibleSocials.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {visibleSocials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Godsmark on ${social.name}`}
                    title={social.name}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy"
                  >
                    <SocialIcon social={social} />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-white/45">
                Social profiles will be linked here.
              </p>
            )}
          </div>

          <div className="mt-12 border-t border-white/15 pt-7">
            <p className="font-display text-xl italic leading-8 text-white/85">
              “Technology should not merely make life easier; it should make
              possibilities greater.”
            </p>
          </div>
        </div>

        {/* Enquiry form */}
        <div className="rounded-xl bg-white p-6 text-navy sm:p-8">
          <h3 className="font-display text-2xl font-semibold">
            Send an enquiry
          </h3>

          <p className="mt-2 text-sm leading-6 text-navy/60">
            Share a little about what you have in mind, and let’s start a
            conversation.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
                Email address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
                placeholder="you@example.com"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="contact-enquiry" className="mb-2 block text-sm font-medium">
                What would you like to discuss?
              </label>
              <select
                id="contact-enquiry"
                required
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                className={fieldClass}
              >
                <option value="">Select an enquiry type</option>
                {site.enquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                Your message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a little about your enquiry..."
                className={`${fieldClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-navy px-6 py-4 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy"
            >
              Send enquiry
              <Send size={16} />
            </button>

            <p className="text-xs leading-5 text-navy/50">
              Submitting opens your email application with your enquiry
              prepared. You will need to send the email from there.
            </p>
          </form>
        </div>
      </div>
    </Section>
  );
}

export default Contact;