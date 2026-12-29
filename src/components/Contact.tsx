"use client";

import { useState } from "react";
import { links } from "@/content/profile";
import { RegisterHeading } from "./RegisterHeading";
import { SourcesToggle } from "./SourcesToggle";

const subjects = ["chatbot", "AI feature", "web app", "mobile app", "API"];

export function Contact() {
  const [subject, setSubject] = useState(subjects[0]);
  const [copied, setCopied] = useState(false);
  const mailto = `mailto:${links.email}?subject=${encodeURIComponent(`Can you check our ${subject}?`)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      location.href = mailto;
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <RegisterHeading key={subject} id="contact-title">{`Is your ${subject} getting it right?`}</RegisterHeading>
      <div className="contact-ask">
        <div>
          <p id="contact-pick">Let me check. What should I look at?</p>
          <div className="contact-subjects" role="group" aria-labelledby="contact-pick">
            {subjects.map((s) => (
              <button key={s} type="button" aria-pressed={s === subject} onClick={() => setSubject(s)}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <a className="button contact-send" href={mailto}>Email me about your {subject}</a>
          <p className="contact-email">
            {links.email}
            <button type="button" className="text-button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
            <span role="status" className="visually-hidden">{copied ? "Email address copied" : ""}</span>
          </p>
        </div>
      </div>
      <footer>
        <ul>
          <li><a href={links.cv} download>Download CV</a></li>
          <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        </ul>
        <p>Apart from the three wrong ones at the start, every fact about me comes from my CV, my LinkedIn profile or an eBay sales screen.</p>
        <SourcesToggle />
      </footer>
    </section>
  );
}
