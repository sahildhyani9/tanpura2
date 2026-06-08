import { createFileRoute } from "@tanstack/react-router";
import { ProgramPage } from "@/components/site/ProgramPage";

export const Route = createFileRoute("/programs/advanced")({
  head: () => ({
    meta: [
      { title: "Advanced Hindustani & Dhrupad Vocal Mentorship | Tanpura House" },
      { name: "description", content: "One-on-one advanced mentorship in Dhrupad and Khayal. Alaap, layakari, repertoire, and performance readiness." },
      { property: "og:title", content: "Advanced Training — Tanpura House" },
      { property: "og:description", content: "For serious practitioners pursuing mastery and performance." },
      { property: "og:url", content: "/programs/advanced" },
    ],
    links: [{ rel: "canonical", href: "/programs/advanced" }],
  }),
  component: () => (
    <ProgramPage
      data={{
        name: "Advanced Training",
        level: "Serious Practitioners",
        intro: "For students pursuing music seriously — with the discipline and time to build a lifelong practice.",
        who: "For students with strong fundamentals, ready for one-on-one mentorship, deep Dhrupad alaap work, and a path towards performance. Admission is by audition or recommendation.",
        curriculum: [
          { title: "Dhrupad Alaap", items: ["Slow nom-tom alaap", "Microtonal precision", "Long-form raag unfolding"] },
          { title: "Khayal Depth", items: ["Complex raags and mishra raags", "Bandish composition basics", "Advanced bol-baant"] },
          { title: "Layakari & Bandish", items: ["Cross-rhythmic improvisation", "Tihai and chakradar", "Tabla sangat skills"] },
          { title: "Performance Craft", items: ["Mehfil and concert preparation", "Stage presence and pacing", "Recording and self-review"] },
        ],
        outcomes: [
          "Hold a 30–60 minute solo performance",
          "Confident command over 8+ raags",
          "Personal artistic identity beginning to form",
          "Ability to teach foundational students",
          "Readiness for public concerts and recordings",
        ],
        duration: "Ongoing — typically multi-year",
        format: "One-on-one · weekly + residency intensives",
      }}
    />
  ),
});
