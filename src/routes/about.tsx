import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { FinalCTA } from "@/components/site/CTA";
import founderImg from "@/assets/founder.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Tanpura House" },
      { name: "description", content: "Founder, teaching philosophy, musical lineage, and methodology of Tanpura House — a modern gurukul for Hindustani Classical Music." },
      { property: "og:title", content: "About Tanpura House" },
      { property: "og:description", content: "Founder, lineage, and the teaching methodology behind a modern gurukul." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={<>A modern gurukul for an ancient art.</>}
        intro="Tanpura House exists to preserve the depth of Hindustani Classical Music — and to make that depth accessible to anyone willing to walk the path."
      />

      <section className="section-y">
        <div className="container-x grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <img src={founderImg} alt="Founder portrait" loading="lazy" width={1200} height={1500} className="aspect-[4/5] w-full rounded-sm object-cover shadow-soft" />
          </div>
          <div className="md:col-span-7">
            <p className="eyebrow mb-3">Founder & Teaching Philosophy</p>
            <h2 className="font-serif text-3xl text-indigo-deep md:text-4xl">
              The teacher you wished you had — patient, present, and rigorous.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              The founder of Tanpura House has spent over two decades inside the
              Dhrupad and Khayal traditions, studying under masters of the
              parampara. The teaching philosophy is simple: meet the student where
              they are; never compromise on swara.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Music here is not entertainment. It is a discipline of attention.
              The goal is not to be heard — it is to listen.
            </p>
          </div>
        </div>
      </section>

      <Section eyebrow="Musical Lineage" title="Standing in a chain of teachers.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { era: "Dhrupad Roots", desc: "The Dagar parampara — the oldest unbroken vocal tradition of India." },
            { era: "Khayal Influences", desc: "Refined exposure to the Gwalior, Agra, and Kirana gharanas." },
            { era: "Contemporary Practice", desc: "A living lineage updated for contemporary students worldwide." },
          ].map((l) => (
            <div key={l.era} className="rounded-sm border border-border bg-card p-7">
              <p className="font-serif text-2xl text-indigo-deep">{l.era}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{l.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Teaching Methodology" title="How we actually teach.">
        <ol className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2">
          {[
            ["Listen first", "Every class begins with sustained listening. The ear must lead the voice."],
            ["Breath & body", "Voice culture grounded in posture, breath, and resonance — before melody."],
            ["Swara, slowly", "Sa, then Re, then everything. No skipping. No shortcuts."],
            ["Raag through bandish", "Raags are not taught as theory; they are inherited through compositions."],
            ["Riyaz design", "Each student gets a personal practice plan they can hold."],
            ["Sangat & stage", "Regular baithaks make a learner into a performer."],
          ].map(([t, d]) => (
            <li key={t} className="bg-card p-7">
              <h3 className="font-serif text-xl text-indigo-deep">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link to="/programs" className="text-sm font-medium text-indigo-deep underline-offset-4 hover:underline">
            See our programs →
          </Link>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
