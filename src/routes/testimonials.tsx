import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { FinalCTA } from "@/components/site/CTA";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Student Stories & Testimonials | Tanpura House" },
      { name: "description", content: "Read what students of Tanpura House say about their journey through Hindustani Classical Music and Dhrupad." },
      { property: "og:title", content: "Testimonials — Tanpura House" },
      { property: "og:description", content: "Stories from our students around the world." },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

const list = [
  { q: "I came in unable to find Sa. A year later, I sang my first bandish in a baithak. The clarity of method is unlike anything I had tried.", n: "Aanya R.", r: "Intermediate, Bangalore" },
  { q: "The Dhrupad foundation completely rebuilt how I think about sound. My voice feels grounded for the first time.", n: "Marc D.", r: "International student, Paris" },
  { q: "Joining the residency was the turning point. Music stopped being a hobby and became a way of living.", n: "Rohan S.", r: "Advanced, Mumbai" },
  { q: "The teacher's patience is rare. I never feel rushed, and yet I am always moving forward.", n: "Priya M.", r: "Foundational, Pune" },
  { q: "I tried other online classes for years. Tanpura House is the first place that took my voice seriously.", n: "James K.", r: "Intermediate, London" },
  { q: "The community is what keeps me going. The baithaks are the highlight of every month.", n: "Sneha G.", r: "Foundational, Delhi" },
];

function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Voices that have transformed."
        intro="Stories from students who walked the path — from first swara to the stage."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <figure key={t.n} className="flex flex-col rounded-sm border border-border bg-card p-7">
              <blockquote className="font-serif text-lg italic leading-relaxed text-indigo-deep">“{t.q}”</blockquote>
              <figcaption className="mt-auto pt-6 text-sm">
                <p className="font-medium text-foreground">{t.n}</p>
                <p className="text-muted-foreground">{t.r}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
