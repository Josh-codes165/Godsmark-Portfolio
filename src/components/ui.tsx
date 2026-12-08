import { useEffect, useRef, useState, type ReactNode } from "react";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  dark = false,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`${dark ? "bg-navy text-ivory" : ""} py-20 md:py-28 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  );
}

export function Heading({
  eyebrow,
  title,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-3xl font-semibold md:text-4xl ${dark ? "text-ivory" : "text-navy"}`}
      >
        {title}
      </h2>
      <div className="mt-4 h-0.5 w-14 bg-gold" />
    </div>
  );
}

export function Button({
  href,
  children,
  variant = "gold",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "outline" | "navy";
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const v = {
    gold: "bg-gold text-navy hover:bg-[#d8b25c]",
    outline:
      "border border-ivory/50 text-ivory hover:border-gold hover:text-gold",
    navy: "bg-navy text-ivory hover:bg-electric",
  }[variant];
  return (
    <a
      href={href}
      {...rest}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${v}`}
    >
      {children}
    </a>
  );
}

// Shows the client's photo if present in /public/images, otherwise an elegant monogram placeholder.
export function Photo({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`pattern flex items-center justify-center bg-navy-deep ${className}`}
      >
        <span className="font-display text-6xl text-gold/80">GC</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}
