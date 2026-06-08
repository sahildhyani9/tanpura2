import { createFileRoute } from "@tanstack/react-router";
import { ProgramPage } from "@/components/site/ProgramPage";

export const Route = createFileRoute("/programs/foundational")({
  head: () => ({
    meta: [
      { title: "Foundational Hindustani Vocal Training | Tanpura House" },
      { name: "description", content: "Beginner-friendly Hindustani Classical Vocal training. Voice opening, Sapt Swara, basic alankaar, your first raag." },
      { property: "og:title", content: "Foundational Training — Tanpura House" },
      { property: "og:description", content: "A structured beginner's path into Hindustani Classical Music." },
      { property: "og:url", content: "/programs/foundational" },
    ],
    links: [{ rel: "canonical", href: "/programs/foundational" }],
  }),
  component: () => (
    <ProgramPage
      data={{
        name: "Foundational Training",
        level: "Beginners",
        intro: "If you have never sung classical music before, this is where you begin — gently, correctly, and with care.",
        who: "For anyone who wants to learn Hindustani Classical Singing from scratch. No prior musical training is required. You will build the technical and listening foundations on which all advanced work depends.",
        curriculum: [
          { title: "Voice & Breath", items: ["Posture and breath alignment", "Open-throat voice production", "Daily vocal warm-ups"] },
          { title: "Swara Foundation", items: ["Locating Sa", "Sapt Swara — the seven notes", "Aakar and akaar exercises"] },
          { title: "Basic Alankaar", items: ["Paltas in multiple speeds", "Ascending and descending patterns", "Building tonal accuracy"] },
          { title: "First Raag", items: ["An introductory raag (Yaman or Bhupali)", "A first bandish in vilambit", "Singing with a tanpura drone"] },
        ],
        outcomes: [
          "Sing seven notes in tune, with a stable Sa",
          "Hold a basic raag for a short alaap",
          "Maintain posture, breath, and tone awareness",
          "Listen to classical music with real understanding",
          "Establish a daily riyaz habit you can sustain",
        ],
        duration: "6 months",
        format: "Online or offline · weekly",
      }}
    />
  ),
});
