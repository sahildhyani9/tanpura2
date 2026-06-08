import { createFileRoute, Link } from "@tanstack/react-router";
import residencyImg from "@/assets/residency.jpg";
import { Section } from "@/components/site/Section";
import { FinalCTA } from "@/components/site/CTA";

export const Route = createFileRoute("/residency")({
  head: () => ({
    meta: [
      { title: "Hindustani Classical Music Residency in India | Tanpura House" },
      { name: "description", content: "An immersive Hindustani Classical Music residency programme. Live, learn, and practice in a traditional gurukul setting in India." },
      { property: "og:title", content: "Residency Programme — Tanpura House" },
      { property: "og:description", content: "Live the music — don't just learn it. Days of immersion at our gurukul." },
      { property: "og:url", content: "/residency" },
      { property: "og:image", content: residencyImg },
      { property: "twitter:image", content: residencyImg },
    ],
    links: [{ rel: "canonical", href: "/residency" }],
  }),
  component: ResidencyPage,
});

function ResidencyPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={residencyImg}
          alt="Gurukul courtyard at dawn"
          width={1600}
          height={1067}
          className="h-[70vh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-deep/30 via-indigo-deep/60 to-indigo-deep/85" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-x pb-16 text-ivory">
            <p className="eyebrow text-gold">The Residency Programme</p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl text-ivory md:text-7xl">
              Live the music. Don't just learn it.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ivory/85">
              An immersive in-person experience for students ready to step out of
              the everyday and into the tradition.
            </p>
          </div>
        </div>
      </section>

      <Section eyebrow="The Experience" title="A day in the gurukul.">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            ["Accommodation", "Simple, comfortable stay in a peaceful setting designed for focus."],
            ["Practice", "Multiple dedicated riyaz sessions — morning, afternoon, and evening."],
            ["Mentorship", "Direct one-on-one work with the founder, plus group sessions."],
            ["Community", "Shared meals, baithaks with visiting artists, and lasting friendships."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-sm border border-border bg-card p-7">
              <h3 className="font-serif text-2xl text-indigo-deep">{t}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Sample Daily Schedule" title="Anchored in rhythm.">
        <ol className="overflow-hidden rounded-sm border border-border">
          {[
            ["05:30", "Morning riyaz — Sa, breath, alaap"],
            ["07:30", "Shared breakfast"],
            ["09:00", "Group session — raag of the day"],
            ["11:30", "One-on-one mentorship"],
            ["13:30", "Lunch & rest"],
            ["16:00", "Bandish, taal, layakari"],
            ["18:30", "Evening raag & sandhi-prakash"],
            ["20:00", "Dinner & baithak"],
          ].map(([time, what], i) => (
            <li
              key={time}
              className={`flex items-center gap-6 px-6 py-5 md:px-8 ${
                i % 2 === 0 ? "bg-card" : "bg-secondary/50"
              }`}
            >
              <span className="font-serif text-xl text-gold tabular-nums w-20 shrink-0">{time}</span>
              <span className="text-foreground/90">{what}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Who Should Apply" title="Is the residency right for you?">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-border bg-card p-7">
            <h3 className="font-serif text-xl text-indigo-deep">This is for you if</h3>
            <ul className="mt-4 space-y-2 text-sm text-foreground/85">
              {[
                "You have at least some musical foundation",
                "You want depth, not novelty",
                "You can commit to a week or longer of focused practice",
                "You are open to traditional discipline",
              ].map((i) => (
                <li key={i} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold" />{i}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-sm border border-border bg-card p-7">
            <h3 className="font-serif text-xl text-indigo-deep">This is not for you if</h3>
            <ul className="mt-4 space-y-2 text-sm text-foreground/85">
              {[
                "You are looking for a music holiday",
                "You expect quick performance results",
                "You are unwilling to keep a daily schedule",
              ].map((i) => (
                <li key={i} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-earth" />{i}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/contact" className="rounded-full bg-indigo-deep px-6 py-3 text-sm font-medium text-ivory">
            Apply for Residency
          </Link>
          <Link to="/contact" className="rounded-full border border-indigo-deep/25 px-6 py-3 text-sm font-medium text-indigo-deep">
            Ask a Question
          </Link>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
