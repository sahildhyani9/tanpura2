import { Link } from "@tanstack/react-router";

const cols = [
  {
    title: "Learn",
    links: [
      { to: "/programs/foundational", label: "Foundational" },
      { to: "/programs/intermediate", label: "Intermediate" },
      { to: "/programs/advanced", label: "Advanced" },
      { to: "/residency", label: "Residency" },
    ],
  },
  {
    title: "Discover",
    links: [
      { to: "/about", label: "About" },
      { to: "/community", label: "Community" },
      { to: "/testimonials", label: "Testimonials" },
      { to: "/resources", label: "Resources" },
    ],
  },
  {
    title: "Connect",
    links: [
      { to: "/contact", label: "Contact" },
      { to: "/contact", label: "Book a Trial Class" },
      { to: "/contact", label: "Talk to Us" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="container-x py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 font-serif text-xl text-indigo-deep">
                ॐ
              </span>
              <span className="font-serif text-2xl text-indigo-deep">Tanpura House</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              A modern gurukul preserving the depth of Hindustani Classical Music
              through Dhrupad wisdom, voice culture, and immersive learning.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <h4 className="eyebrow mb-4 text-foreground">{c.title}</h4>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-foreground/75 hover:text-indigo-deep">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="md:col-span-1" />
        </div>

        <hr className="hairline my-10" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Tanpura House. All rights reserved.</p>
          <p className="font-serif italic text-earth">
            Nāda Brahma — Sound is the divine.
          </p>
        </div>
      </div>
    </footer>
  );
}
