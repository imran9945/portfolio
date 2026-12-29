"use client";

import { useEffect, useRef, useState } from "react";
import { checks } from "@/content/profile";
import { prefersReducedMotion } from "@/lib/motion";
import { Claim } from "./Claim";
import { RegisterHeading } from "./RegisterHeading";

/** Every character gets a fixed slot, so matching digits land exactly on each other. */
function Slots({ text }: { text: string }) {
  return [...text].map((char, i) => (
    <span key={i} className={isThin(char) ? "slot slot-thin" : char === "%" ? "slot slot-wide" : "slot"}>
      {char}
    </span>
  ));
}

const isThin = (char: string) => /[.,\s]/.test(char);
const slotWidth = (text: string) => [...text].reduce((sum, char) => sum + (isThin(char) ? 0.27 : char === "%" ? 1 : 0.66), 0);

export function Chatbot() {
  const [index, setIndex] = useState(0);
  const [slide, setSlide] = useState(100);
  const bench = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const check = checks[index];

  const play = () => {
    cancelAnimationFrame(frame.current);
    if (prefersReducedMotion()) return setSlide(100);
    setSlide(0);
    const began = performance.now() + 550;
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - began) / 1100));
      setSlide(Math.round((1 - (1 - t) ** 4) * 1000) / 10);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.4 },
    );
    if (bench.current) observer.observe(bench.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const choose = (i: number) => {
    setIndex(i);
    play();
    // On a phone the list sits above the result, so bring the result into view.
    if (matchMedia("(max-width: 800px)").matches) {
      sheet.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "instant" : "smooth", block: "start" });
    }
  };
  const next = (index + 1) % checks.length;

  const matched = slide > 96;
  const widest = Math.max(slotWidth(check.said), slotWidth(check.known));

  return (
    <section id="chatbot" className="chatbot" aria-labelledby="chatbot-title">
      <header className="lead">
        <RegisterHeading id="chatbot-title">My main job is doubting a chatbot</RegisterHeading>
        <p>
          <Claim source="CV and LinkedIn">
            It sits inside the CRM at Al Essa Company and answers questions about sales.
          </Claim>{" "}
          People make decisions with what it tells them. So I ask it hard questions and lay its answers over the real
          data.
        </p>
      </header>

      <div className="bench" ref={bench}>
        <div className="bench-side">
          <div className="bench-checks" role="group" aria-label="Kinds of check">
            {checks.map((c, i) => (
              <button key={c.id} type="button" aria-pressed={i === index} onClick={() => choose(i)}>
                {c.name}
              </button>
            ))}
          </div>
          <p className="aside">
            I made up these questions and numbers to show the method. The company’s data stays private.
          </p>
        </div>

        <div className="bench-sheet" ref={sheet}>
          <dl className="turns">
            {check.turns.map((turn, i) => (
              <div key={`${check.id}-${i}`} data-who={turn.who}>
                <dt>{turn.who}</dt>
                <dd>{turn.text}</dd>
              </div>
            ))}
            <div data-who="Data">
              <dt>Real data</dt>
              <dd>{check.record}</dd>
            </div>
          </dl>

          <div className="overlay" style={{ "--slide": slide / 100, "--em": widest } as React.CSSProperties} aria-hidden="true">
            <span className="overlay-said"><Slots text={check.said} /></span>
            <span className="overlay-known"><Slots text={check.known} /></span>
          </div>

          <label className="slider">
            <span>Slide the real data over the answer. A match prints fully dark. Any pink or green is a mistake.</span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={slide}
              aria-valuetext={matched ? "Data laid over the answer" : `${Math.round(slide)}% of the way`}
              onChange={(event) => {
                cancelAnimationFrame(frame.current);
                setSlide(Number(event.target.value));
              }}
            />
          </label>

          <div className="verdict" data-shown={matched}>
            <p className="verdict-finding">{check.finding}</p>
            <p>
              <strong>What I’d write up:</strong> {check.writeUp}
            </p>
          </div>
          <button type="button" className="text-button" onClick={() => choose(next)}>
            Next check: {checks[next].name.charAt(0).toLowerCase() + checks[next].name.slice(1)}
          </button>
        </div>
      </div>

      <div className="casefile">
        <div className="casefile-count">
          <RegisterHeading as="p" className="poster">500+</RegisterHeading>
          <p>
            <Claim source="CV and LinkedIn">automated tests completed across all my work, and hundreds of bugs reported</Claim>
          </p>
        </div>
        <div className="casefile-work">
          <h3>What I do on the chatbot</h3>
          <ul>
            <li><Claim source="LinkedIn">Design the test scenarios, including edge cases and long conversations</Claim></li>
            <li><Claim source="LinkedIn">Check answers for accuracy, relevance, completeness and memory of what was said</Claim></li>
            <li><Claim source="LinkedIn">Test how the AI service connects to the CRM and its APIs</Claim></li>
            <li><Claim source="LinkedIn">Record each AI bug in Jira with the conditions that reproduce it</Claim></li>
          </ul>
          <p>
            <Claim source="LinkedIn">
              On this project since May 2026, using prompt testing, response evaluation, Postman, REST APIs and Jira.
            </Claim>
          </p>
        </div>
      </div>
    </section>
  );
}
