import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { FinalCTA } from "@/components/site/CTA";
import baithakImg from "@/assets/baithak.jpg";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community, Baithaks & Events | Tanpura House" },
      { name: "description", content: "Baithaks, events, and student performances at Tanpura House. A sangat of serious learners preserving Hindustani Classical Music." },
      { property: "og:title", content: "Community — Tanpura House" },
      { property: "og:description", content: "Baithaks, events, and student performances." },
      { property: "og:url", content: "/community" },
    ],
    links: [{ rel: "canonical", href: "/community" }],
  }),
  component: CommunityPage,
});

function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="Community"
        title="Music is kept alive in sangat."
        intro="Baithaks, performances, and gatherings — the soil in which every student grows."
      />

      <section className="section-y">
        <div className="container-x grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <img
            src={baithakImg}
            alt="Baithak gathering"
            loading="lazy"
            width={1600}
            height={1067}
            className="aspect-[3/2] w-full rounded-sm object-cover shadow-soft"
          />
          <div>
            <p className="eyebrow mb-3">Baithaks</p>
            <h2 className="font-serif text-3xl text-indigo-deep md:text-4xl">Intimate gatherings, traditional listening.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Once a month, students and rasikas gather in a small room around a
              tanpura. No stage. No spectacle. Just sound, attention, and the
              quiet exchange that defines this music.
            </p>
          </div>
        </div>
      </section>

      <Section eyebrow="Events" title="What's happening.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { tag: "Upcoming", title: "Monsoon Baithak", date: "August 2026", desc: "Raags of the rains — student and guest performances." },
            { tag: "Upcoming", title: "Dhrupad Intensive", date: "October 2026", desc: "Three days dedicated to alaap and nom-tom." },
            { tag: "Past", title: "Spring Recital", date: "April 2026", desc: "Foundational and intermediate students presented their first bandishes." },
          ].map((e) => (
            <article key={e.title} className="rounded-sm border border-border bg-card p-7">
              <p className="eyebrow">{e.tag} · {e.date}</p>
              <h3 className="mt-3 font-serif text-2xl text-indigo-deep">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.desc}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Student Performances" title="From riyaz to recital.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="group relative aspect-video overflow-hidden rounded-sm border border-border bg-indigo-deep">
              <div className="absolute inset-0 grid place-items-center text-ivory/70">
                <span className="font-serif text-lg italic">Performance {i}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
