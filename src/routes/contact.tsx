import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Section } from "@/components/site/Section";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book a Trial Class | Contact Tanpura House" },
      { name: "description", content: "Book a trial class or talk to us about Hindustani Classical Music programs, residencies, and online classes at Tanpura House." },
      { property: "og:title", content: "Contact — Tanpura House" },
      { property: "og:description", content: "Book a trial class or get in touch." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Begin"
        title="Book a trial class."
        intro="Tell us a little about yourself — we'll reach out within 24 hours to schedule a one-on-one trial class with the teacher."
      />

      <Section>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            {submitted ? (
              <div className="rounded-sm border border-gold/40 bg-secondary/50 p-10 text-center">
                <p className="font-serif text-3xl text-indigo-deep">Pranaam 🙏</p>
                <p className="mt-3 text-muted-foreground">
                  We've received your message. The teacher will write to you shortly to schedule your trial class.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-5 rounded-sm border border-border bg-card p-7 md:p-10"
              >
                <Field label="Your name" name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone / WhatsApp" name="phone" type="tel" />
                <div>
                  <label className="eyebrow mb-2 block">I'm interested in</label>
                  <select
                    name="interest"
                    className="w-full rounded-sm border border-input bg-background px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  >
                    <option>Foundational program (beginner)</option>
                    <option>Intermediate program</option>
                    <option>Advanced mentorship</option>
                    <option>Residency programme</option>
                    <option>Not sure yet — please advise</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-indigo-deep px-6 py-3.5 text-sm font-medium text-ivory shadow-soft transition hover:bg-indigo-deep/90"
                >
                  Book My Trial Class
                </button>
                <p className="text-xs text-muted-foreground">
                  We respect your time. No spam, just a real reply from a real teacher.
                </p>
              </form>
            )}
          </div>

          <aside className="md:col-span-5">
            <div className="rounded-sm border border-border bg-secondary/40 p-7 md:p-10">
              <h2 className="font-serif text-2xl text-indigo-deep">Talk to us</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <Contact icon={Mail} label="Email" value="hello@tanpurahouse.com" href="mailto:hello@tanpurahouse.com" />
                <Contact icon={Phone} label="Call" value="+91 99999 99999" href="tel:+919999999999" />
                <Contact icon={MessageCircle} label="WhatsApp" value="Message us" href="https://wa.me/919999999999" />
                <Contact icon={MapPin} label="Visit" value="Pune, Maharashtra · India" />
              </ul>
            </div>
            <p className="mt-6 px-1 text-sm leading-relaxed text-muted-foreground">
              Replies usually within a day. For residency applications, please mention your background briefly so we can prepare for the conversation.
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow mb-2 block">{label}{required && <span className="ml-1 text-saffron">*</span>}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-sm border border-input bg-background px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
      />
    </div>
  );
}

function Contact({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  const inner = (
    <>
      <Icon size={18} className="mt-0.5 text-gold" />
      <span>
        <span className="block text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="text-foreground">{value}</span>
      </span>
    </>
  );
  return (
    <li className="flex gap-3">
      {href ? <a href={href} className="flex gap-3 hover:text-indigo-deep">{inner}</a> : inner}
    </li>
  );
}
