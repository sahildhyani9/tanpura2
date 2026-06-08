import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-tanpura.jpg";
import founderImg from "@/assets/founder.jpg";
import baithakImg from "@/assets/baithak.jpg";
import residencyImg from "@/assets/residency.jpg";
import { Section } from "@/components/site/Section";
import { FinalCTA } from "@/components/site/CTA";
import { ArrowRight, Sparkles, BookOpen, Mic2, Users, Mountain, Compass } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tanpura House — Hindustani Classical Vocal & Dhrupad Academy" },
      {
        name: "description",
        content:
          "Transform your voice through Hindustani Classical Music. Structured training, Dhrupad wisdom, voice culture, immersive residencies. Book a trial class.",
      },
      { property: "og:title", content: "Tanpura House — Hindustani Classical Vocal Academy" },
      {
        property: "og:description",
        content:
          "A modern gurukul for serious musical growth. Online & offline classes, residency programmes, baithaks.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const pillars = [
  { icon: BookOpen, title: "Structured Learning", desc: "A clear roadmap from beginner to advanced — no guesswork." },
  { icon: Sparkles, title: "Dhrupad Foundation", desc: "Built on the oldest surviving tradition of Indian classical music." },
  { icon: Mic2, title: "Voice Culture", desc: "Technical, breath-led vocal development — not just singing." },
  { icon: Users, title: "Community", desc: "Baithaks, performances, and a sangat of serious learners." },
  { icon: Mountain, title: "Residency", desc: "Immersive in-person learning — eat, sleep, breathe music." },
  { icon: Compass, title: "Personal Mentorship", desc: "Direct guidance from a teacher rooted in lineage." },
];

const journey = [
  { step: "01", title: "Beginner", desc: "Sa, breath, swara — laying the soil." },
  { step: "02", title: "Intermediate", desc: "Raag, taal, alankaar — building the trunk." },
  { step: "03", title: "Advanced", desc: "Bandish, alaap, layakari — growing branches." },
  { step: "04", title: "Performance", desc: "Confidence on the stage and in the baithak." },
  { step: "05", title: "Artistic Growth", desc: "A lifetime in the tradition." },
];

const programs = [
  { to: "/programs/foundational", name: "Foundational", level: "Beginners", lines: ["Voice opening", "Sapt swara", "Basic alankaar", "First raag"] },
  { to: "/programs/intermediate", name: "Intermediate", level: "Some training", lines: ["Multiple raags", "Bandish singing", "Taal cycles", "Layakari basics"] },
  { to: "/programs/advanced", name: "Advanced", level: "Serious practitioners", lines: ["Dhrupad alaap", "Complex raags", "Performance practice", "Personal repertoire"] },
];

const formats = [
  { name: "Online", desc: "Live one-on-one and small group sessions for students worldwide.", to: "/programs" },
  { name: "Offline", desc: "In-person classes in an intimate, traditional setting.", to: "/programs" },
  { name: "Residency", desc: "Days and weeks of full immersion. Live the music.", to: "/residency" },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="container-x grid items-center gap-10 py-12 md:grid-cols-12 md:gap-12 md:py-24">
          <div className="md:col-span-7">
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="gold-rule" /> A Modern Gurukul
            </p>
            <h1 className="text-balance font-serif text-4xl leading-[1.05] text-indigo-deep md:text-7xl">
              Transform your voice through{" "}
              <em className="font-normal text-earth">Hindustani Classical Music</em>.
            </h1>
            <p className="text-balance mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Learn through structured training, Dhrupad wisdom, voice culture
              development, and immersive musical experiences — guided by lineage,
              not algorithms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-indigo-deep px-6 py-3.5 text-sm font-medium text-ivory shadow-soft transition hover:bg-indigo-deep/90"
              >
                Book a Trial Class
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-full border border-indigo-deep/25 px-6 py-3.5 text-sm font-medium text-indigo-deep transition hover:bg-secondary"
              >
                Explore Programs
              </Link>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                ["15+", "Years teaching"],
                ["400+", "Students guided"],
                ["50+", "Baithaks hosted"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-serif text-2xl text-indigo-deep md:text-3xl">{n}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-sm bg-gradient-to-br from-gold/20 via-transparent to-indigo-deep/10 blur-2xl" />
              <img
                src={heroImg}
                alt="Tanpura resting on a woven mat in warm light"
                width={1600}
                height={1200}
                className="aspect-[4/5] w-full rounded-sm object-cover shadow-elevated"
              />
              <div className="absolute -bottom-6 -left-6 hidden rounded-sm border border-border bg-card px-5 py-4 shadow-soft md:block">
                <p className="font-serif text-2xl italic text-indigo-deep">Nāda Brahma</p>
                <p className="text-xs text-muted-foreground">Sound is the divine</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <Section
        eyebrow="Why Tanpura House"
        title={<>A serious place for a serious art.</>}
        intro="Six pillars that shape every student's journey — from first swara to a life in music."
      >
        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="group bg-card p-7 transition hover:bg-secondary/60">
              <p.icon className="text-gold" size={26} strokeWidth={1.4} />
              <h3 className="mt-5 font-serif text-2xl text-indigo-deep">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* JOURNEY */}
      <Section
        eyebrow="The Learning Journey"
        title="From silence to swara to sangeet."
        intro="Music is not a course; it is a path. Here is how it unfolds at Tanpura House."
      >
        <ol className="relative grid gap-6 md:grid-cols-5 md:gap-4">
          {journey.map((j, i) => (
            <li key={j.step} className="relative rounded-sm border border-border bg-card p-6">
              <p className="font-serif text-3xl text-gold">{j.step}</p>
              <h3 className="mt-2 font-serif text-xl text-indigo-deep">{j.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{j.desc}</p>
              {i < journey.length - 1 && (
                <span className="absolute -right-2 top-1/2 hidden h-px w-4 bg-gold md:block" />
              )}
            </li>
          ))}
        </ol>
      </Section>

      {/* PROGRAMS */}
      <Section
        eyebrow="Programs"
        title="Three tracks. One tradition."
        intro="Whether you are stepping in for the first time or refining a lifetime of practice."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {programs.map((p) => (
            <Link
              key={p.name}
              to={p.to}
              className="group flex flex-col rounded-sm border border-border bg-card p-7 transition hover:border-gold/60 hover:shadow-soft"
            >
              <p className="eyebrow">{p.level}</p>
              <h3 className="mt-3 font-serif text-3xl text-indigo-deep">{p.name}</h3>
              <ul className="mt-5 space-y-2 text-sm text-foreground/80">
                {p.lines.map((l) => (
                  <li key={l} className="flex gap-2">
                    <span className="mt-1 inline-block h-1 w-1 rounded-full bg-gold" />
                    {l}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-6 text-sm font-medium text-indigo-deep">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* FORMATS */}
      <Section eyebrow="Learning Formats" title="Learn the way that fits your life.">
        <div className="grid gap-6 md:grid-cols-3">
          {formats.map((f) => (
            <Link key={f.name} to={f.to} className="rounded-sm border border-border bg-secondary/40 p-7 transition hover:bg-secondary">
              <h3 className="font-serif text-2xl text-indigo-deep">{f.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              <span className="mt-5 inline-block text-sm font-medium text-indigo-deep">Learn more →</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* FOUNDER */}
      <section className="section-y bg-secondary/40">
        <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <img
              src={founderImg}
              alt="Founder of Tanpura House with tanpura"
              loading="lazy"
              width={1200}
              height={1500}
              className="aspect-[4/5] w-full rounded-sm object-cover shadow-soft"
            />
          </div>
          <div className="md:col-span-7">
            <p className="eyebrow mb-4">The Founder</p>
            <h2 className="font-serif text-3xl text-indigo-deep md:text-5xl">
              A teacher rooted in lineage — and present to your practice.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Trained for over two decades in the Dhrupad tradition and the
              broader Hindustani Khayal school, the founder of Tanpura House
              brings rigor, patience, and the unhurried depth that this art
              demands. Every student is met where they are and led — slowly,
              honestly — to where they can go.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-indigo-deep underline-offset-4 hover:underline"
            >
              Meet Your Mentor <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Section eyebrow="From our students" title="Voices that have transformed.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { q: "I came in unable to find Sa. A year later, I sang my first bandish in a baithak. The clarity of method is unlike anything I had tried.", n: "Aanya R.", r: "Intermediate student" },
            { q: "The Dhrupad foundation completely rebuilt how I think about sound. My voice feels grounded for the first time.", n: "Marc D.", r: "International student" },
            { q: "Joining the residency was the turning point. Music stopped being a hobby and became a way of living.", n: "Rohan S.", r: "Advanced practitioner" },
          ].map((t) => (
            <figure key={t.n} className="flex flex-col rounded-sm border border-border bg-card p-7">
              <blockquote className="font-serif text-lg italic leading-relaxed text-indigo-deep">
                “{t.q}”
              </blockquote>
              <figcaption className="mt-auto pt-6 text-sm">
                <p className="font-medium text-foreground">{t.n}</p>
                <p className="text-muted-foreground">{t.r}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/testimonials" className="text-sm font-medium text-indigo-deep underline-offset-4 hover:underline">
            Read all stories →
          </Link>
        </div>
      </Section>

      {/* COMMUNITY */}
      <section className="section-y">
        <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-6">
            <img
              src={baithakImg}
              alt="Baithak gathering at Tanpura House"
              loading="lazy"
              width={1600}
              height={1067}
              className="aspect-[3/2] w-full rounded-sm object-cover shadow-soft"
            />
          </div>
          <div className="md:col-span-6">
            <p className="eyebrow mb-4">Sangat — The Community</p>
            <h2 className="font-serif text-3xl text-indigo-deep md:text-5xl">
              Music is kept alive by those who gather around it.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Monthly baithaks, intimate concerts, student recitals, and visiting
              artists — the sangat at Tanpura House is the soil that helps every
              voice grow.
            </p>
            <Link
              to="/community"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-indigo-deep underline-offset-4 hover:underline"
            >
              See our community <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Residency preview */}
      <section className="relative overflow-hidden">
        <img
          src={residencyImg}
          alt="Gurukul courtyard at dawn"
          loading="lazy"
          width={1600}
          height={1067}
          className="h-[60vh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-indigo-deep/70" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-x text-ivory">
            <p className="eyebrow text-gold">The Residency Programme</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl text-ivory md:text-5xl">
              Live the music — don't just learn it.
            </h2>
            <p className="mt-5 max-w-xl text-ivory/85">
              Days of immersion. Dawn riyaz. Shared meals. Mentorship that lasts
              a lifetime.
            </p>
            <Link
              to="/residency"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-indigo-deep"
            >
              Discover the Residency <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
