import { createFileRoute } from "@tanstack/react-router";
import { ProgramPage } from "@/components/site/ProgramPage";

export const Route = createFileRoute("/programs/intermediate")({
  head: () => ({
    meta: [
      { title: "Intermediate Hindustani Vocal Training | Tanpura House" },
      { name: "description", content: "Deepen your practice with multiple raags, bandish singing, taal cycles, and the basics of layakari." },
      { property: "og:title", content: "Intermediate Training — Tanpura House" },
      { property: "og:description", content: "For students with some musical training who want structured deepening." },
      { property: "og:url", content: "/programs/intermediate" },
    ],
    links: [{ rel: "canonical", href: "/programs/intermediate" }],
  }),
  component: () => (
    <ProgramPage
      data={{
        name: "Intermediate Training",
        level: "Intermediate Learners",
        intro: "For students who can hold Sa, sing a basic raag, and are ready to build real depth and structure.",
        who: "For learners with some prior training — perhaps a year or two — who feel stuck and want a structured way forward. The focus is on building a real raag vocabulary, taal awareness, and the beginnings of artistic expression.",
        curriculum: [
          { title: "Multiple Raags", items: ["3–4 raags across times of day", "Vadi-Samvadi awareness", "Chalan and characteristic phrases"] },
          { title: "Bandish & Composition", items: ["Vilambit and drut bandish", "Lyric clarity and bhaav", "Bandish memorisation method"] },
          { title: "Taal & Layakari", items: ["Teentaal, Ektaal, Jhaptaal", "Sam awareness", "Basic dugun, tigun, chaugun"] },
          { title: "Alaap & Vistaar", items: ["Slow raag development", "Sthayi–antara structure", "Building short performances"] },
        ],
        outcomes: [
          "Sing 3–4 raags with clear identity",
          "Hold bandish in multiple taals",
          "Begin laya manipulation with confidence",
          "Perform short pieces in a baithak setting",
          "Self-design weekly riyaz schedules",
        ],
        duration: "9–12 months",
        format: "Online or offline · weekly + monthly intensives",
      }}
    />
  ),
});
