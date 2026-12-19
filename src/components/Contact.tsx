"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./icons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={20} /> },
  {
    label: "LinkedIn",
    value: "/in/sanjivani-shendre",
    href: profile.linkedin,
    icon: <LinkedinIcon className="h-5 w-5" />,
  },
  {
    label: "GitHub",
    value: "/Sanjivani2623",
    href: profile.github,
    icon: <GithubIcon className="h-5 w-5" />,
  },
];

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none transition placeholder:text-muted focus:border-accent";

export default function Contact() {
  const [error, setError] = useState("");

  // No backend yet: build a mailto link so the message reaches the inbox
  function onSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
      setError("Please add your name, a valid email and a message.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-24">
      <div className="orb -bottom-56 -right-40 h-[26rem] w-[26rem] opacity-70" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-14 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Get in touch" title={<>Let&rsquo;s<br /><span className="text-accent">Connect.</span></>}>
              Have a project in mind, a question, or just want to say hi? Feel free to reach out.
            </SectionHeading>
            <Reveal delay={0.15} className="mt-8">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                Email Me <ArrowUpRight size={16} />
              </a>
            </Reveal>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <ul className="space-y-4">
              {links.map((l, i) => (
                <Reveal key={l.label} delay={0.05 * i}>
                  <li>
                    <a
                      href={l.href}
                      target={l.label === "Email" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-3 transition hover:border-accent/50"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                        {l.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">{l.label}</span>
                        <span className="block truncate text-xs text-muted group-hover:text-accent">
                          {l.value}
                        </span>
                      </span>
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.1}>
              <form onSubmit={onSubmit} noValidate className="space-y-3">
                <input name="name" placeholder="Name" aria-label="Name" className={field} />
                <input name="email" type="email" placeholder="Email" aria-label="Email" className={field} />
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Message"
                  aria-label="Message"
                  className={`${field} resize-none`}
                />
                {error && (
                  <p role="alert" className="text-xs text-accent">
                    {error}
                  </p>
                )}
                <button type="submit" className="btn-primary">
                  Send Message <Send size={15} />
                </button>
                <p className="text-[11px] text-muted">Opens your email app with the message ready to send.</p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
