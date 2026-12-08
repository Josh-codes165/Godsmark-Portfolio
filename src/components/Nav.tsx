import { useState } from "react";

const nav = [
  ["About", "#about"],
  ["Ventures", "#ventures"],
  ["Services", "#services"],
  ["Book", "#book"],
  ["Speaking", "#speaking"],
  ["Insights", "#media"],
  ["Contact", "#contact"],
];

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/20 bg-navy-deep/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold text-ivory"
        >
          Godsmark <span className="text-gold">Chukwudike</span>
        </a>

        <nav className="hidden gap-7 md:flex">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-ivory/80 transition hover:text-gold"
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="text-ivory md:hidden"
        >
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path
              d={open ? "M5 5l14 14M19 5L5 19" : "M4 7h16M4 12h16M4 17h16"}
            />
          </svg>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-gold/20 bg-navy-deep px-5 py-5 md:hidden">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-ivory/90 transition hover:text-gold"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}


export default Nav