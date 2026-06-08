import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { FinalCTA } from "@/components/site/CTA";
import { Check } from "lucide-react";

export interface ProgramData {
  name: string;
  level: string;
  who: string;
  intro: string;
  curriculum: { title: string; items: string[] }[];
  outcomes: string[];
  duration: string;
  format: string;
}

export function ProgramPage({ data }: { data: ProgramData }) {
  return (
    <>
      <PageHero eyebrow={`Programs · ${data.level}`} title={data.name} intro={data.intro} />

      <Section eyebrow="Who is it for?" title={<>Built for: {data.level.toLowerCase()}.</>}>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{data.who}</p>
      </Section>

      <Section eyebrow="Curriculum" title="What you'll learn.">
        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2">
          {data.curriculum.map((m) => (
            <div key={m.title} className="bg-card p-7">
              <h3 className="font-serif text-xl text-indigo-deep">{m.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                {m.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Outcomes" title="Skills you will carry.">
        <ul className="grid gap-3 md:grid-cols-2">
          {data.outcomes.map((o) => (
            <li key={o} className="flex gap-3 rounded-sm border border-border bg-card p-5 text-sm text-foreground/90">
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              {o}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-4 rounded-sm border border-border bg-secondary/50 p-7 md:grid-cols-3">
          <Detail label="Duration" value={data.duration} />
          <Detail label="Format" value={data.format} />
          <Detail label="Mentorship" value="Direct, ongoing" />
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/contact" className="rounded-full bg-indigo-deep px-6 py-3 text-sm font-medium text-ivory">
            Book a Trial Class
          </Link>
          <Link to="/contact" className="rounded-full border border-indigo-deep/25 px-6 py-3 text-sm font-medium text-indigo-deep">
            Talk to Us
          </Link>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}

function Detail({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <p className="mt-1 font-serif text-xl text-indigo-deep">{value}</p>
    </div>
  );
}
