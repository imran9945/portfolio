"use client";

import { useEffect, useState } from "react";
import { introduction, links, type Fact } from "@/content/profile";
import { SheetField } from "./SheetField";
import { SourcesToggle } from "./SourcesToggle";

const facts = introduction.filter((part): part is Fact => typeof part !== "string");
const planted = facts.filter((fact) => fact.planted);

export function Opening() {
  const [checked, setChecked] = useState<string[]>([]);
  const [last, setLast] = useState<string>();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const found = planted.filter((fact) => checked.includes(fact.id)).length;
  const done = found === planted.length;
  const latest = facts.find((fact) => fact.id === last);

  const check = (fact: Fact) => {
    setChecked((ids) => (ids.includes(fact.id) ? ids : [...ids, fact.id]));
    setLast(fact.id);
  };
  const showAll = () => {
    setChecked(facts.map((fact) => fact.id));
    setLast(undefined);
  };
  const reset = () => {
    setChecked([]);
    setLast(undefined);
  };

  let message = "";
  if (done) message = "All three found. That's what I do at work, with a chatbot that answers sales questions.";
  else if (latest?.planted) message = `Caught it. ${latest.planted} is wrong. My ${latest.source.replace("and", "and my")} say ${latest.truth}.`;
  else if (latest) message = `“${latest.truth}” is right. It's on my ${latest.source.replace("and", "and my")}.`;

  return (
    <section id="start" className="opening" aria-labelledby="name">
      <SheetField word="IMRAN" misregister={planted.length - found} className="opening-field" />
      <div className="opening-text">
        <div className="opening-who">
          <h1 id="name">Muhammad Imran</h1>
          <p className="opening-role">Senior software engineer in Pakistan, working remotely. I test whether AI gives businesses the right answer.</p>
          <div className="actions">
            <a className="button" href={links.cv} download>
              Download CV
            </a>
            <a className="button button-quiet" href="#contact">
              Contact me
            </a>
          </div>
          <ul className="key" aria-label="What the colours mean">
            <li data-ink="said">What was said</li>
            <li data-ink="known">What is true</li>
            <li data-ink="both">Where they match</li>
          </ul>
          <SourcesToggle className="opening-sources" />
        </div>

        <div className="puzzle">
          <p className="puzzle-ask" id="puzzle-ask">
            Three facts here are wrong, so my name won’t line up. Tap the ones you doubt.
          </p>
          <p className="puzzle-text">
            {introduction.map((part, i) => {
              if (typeof part === "string") return <span key={i}>{part}</span>;
              const isChecked = checked.includes(part.id);
              const state = !isChecked ? "open" : part.planted ? "fixed" : "right";
              const shown = part.planted && !isChecked && ready ? part.planted : part.truth;
              return (
                <button
                  key={part.id}
                  type="button"
                  className="fact"
                  data-state={state}
                  data-planted={part.planted}
                  aria-label={isChecked ? `${shown}, checked` : shown}
                  suppressHydrationWarning
                  onClick={() => check(part)}
                >
                  <span className="fact-truth">{part.truth}</span>
                </button>
              );
            })}
          </p>
          <div className="puzzle-foot">
            <p role="status">{message || `${found} of ${planted.length} found`}</p>
            {done ? (
              <span className="puzzle-links">
                <a href="#chatbot">See how I test it</a>
                <button type="button" className="text-button" onClick={reset}>
                  Play again
                </button>
              </span>
            ) : (
              <button type="button" className="text-button" onClick={showAll}>
                Show me the answers
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
