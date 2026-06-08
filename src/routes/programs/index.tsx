import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { FinalCTA } from "@/components/site/CTA";

export const Route = createFileRoute("/programs/")({
  head: () => ({
    meta: [
      { title: "Programs — Hindustani Classical Vocal Training | Tanpura House" },
      { name: "description", content: "Foundational, intermediate, and advanced Hindustani Classical Vocal programs. Online and offline. Structured curriculum with Dhrupad foundation." },
      { property: "og:title", content: "Programs — Tanpura House" },
      { property: "og:description", content: "Three structured tracks: Foundational, Intermediate, Advanced." },
      { property: "og:url", content: "/programs" },
    ],
    links: [{ rel: "canonical", href: "/programs" }],
  }),
  component: ProgramsIndex,
});

const tracks = [
  {
    to: "/programs/foundational",
    name: "Foundational",
    level: "Beginners — no prior training needed",
    duration: "6 months",
    summary: "Open your voice, find Sa, learn how to listen, sing your first raag with confidence.",
  },
  {
    to: "/programs/intermediate",
    name: "Intermediate",
    level: "Some training",
    duration: "9–12 months",
    summary: "Build a working raag vocabulary, sing bandishes with taal, and develop layakari.",
  },
  {
    to: "/programs/advanced",
    name: "Advanced",
    level: "Serious practitioners",
    duration: "Ongoing",
    summary: "Dhrupad alaap, deep raag exploration, personal repertoire, performance readiness.",
  },
];

function ProgramsIndex() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="A structured path from first swara to performance."
        intro="Three tracks, one unbroken tradition. Each program offered online or offline, with optional residency intensives."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {tracks.map((t) => (
            <Link key={t.name} to={t.to} className="group flex flex-col rounded-sm border border-border bg-card p-7 transition hover:border-gold/60 hover:shadow-soft">
              <p className="eyebrow">{t.level}</p>
              <h2 className="mt-3 font-serif text-3xl text-indigo-deep">{t.name}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.summary}</p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-5 text-xs text-muted-foreground">
                <span>Duration</span>
                <span className="font-medium text-foreground">{t.duration}</span>
              </div>
              <span className="mt-6 text-sm font-medium text-indigo-deep">Explore →</span>
            </Link>
          ))}
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
