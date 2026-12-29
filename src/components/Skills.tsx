"use client";

import { useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { places, skills, type PlaceId, type Skill } from "@/content/profile";
import { useMounted } from "@/lib/useMounted";
import { Claim } from "./Claim";
import { RegisterHeading } from "./RegisterHeading";

const ROW = 54;
const HEIGHT = skills.length * ROW;
const placeY = (id: PlaceId) => (places.findIndex((p) => p.id === id) + 0.5) * (HEIGHT / places.length);
/** Two discs: joined for daily work, overlapping for used at work, apart for study. */
function Level({ level }: { level: Skill["level"] }) {
  return <span className="level" data-level={level} aria-hidden="true" />;
}

const STRANDS = [-3, -2, -1, 0, 1, 2, 3];

/** One strand of a bundle. The two inks twist around each other, then settle together. */
function strand(y0: number, y1: number, offset: number, ink: 1 | -1) {
  const points: string[] = [];
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    const ease = t * t * (3 - 2 * t);
    const twist = Math.sin(t * Math.PI * 3 + offset * 0.22) * Math.sin(t * Math.PI) * 11 * ink;
    points.push(`${(t * 400).toFixed(1)} ${(y0 + (y1 - y0) * ease + offset * 2.1 + twist).toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}

export function Skills() {
  const [selected, setSelected] = useState(skills[0].id);
  const mounted = useMounted();
  const current = skills.find((s) => s.id === selected);

  const choose = (event: MouseEvent<HTMLButtonElement>, id: string) => {
    // On small screens the open skill sits in the list, so closing one above
    // would move the page. Keep the tapped name under the finger.
    const button = event.currentTarget;
    const before = button.getBoundingClientRect().top;
    flushSync(() => setSelected(id));
    const moved = button.getBoundingClientRect().top - before;
    if (moved) window.scrollBy({ top: moved, behavior: "instant" });
  };

  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <header className="lead">
        <RegisterHeading id="skills-title">What I can do, and where I did it</RegisterHeading>
        <p>Pick a skill to see what it means in practice, and the places I’ve used it.</p>
      </header>

      <div className="loom" style={{ "--row": `${ROW}px` } as React.CSSProperties}>
        <ul className="loom-skills">
          {skills.map((skill) => {
            const open = skill.id === selected;
            return (
              <li key={skill.id} data-open={open}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`skill-${skill.id}`}
                    onClick={(event) => choose(event, skill.id)}
                  >
                    <Level level={skill.level} />
                    {skill.name}
                  </button>
                </h3>
                <div className="skill" id={`skill-${skill.id}`}>
                  <p className="skill-level">{skill.level}</p>
                  <p className="skill-meaning">{skill.meaning}</p>
                  <p>
                    <strong>What I can do for you</strong>
                    {skill.canDo}
                  </p>
                  <div>
                    <strong>Where I’ve done it</strong>
                    <ul>
                      {skill.used.map((use) => (
                        <li key={use.place}>
                          <Claim source="CV and LinkedIn">
                            {places.find((p) => p.id === use.place)!.name}. {use.how}.
                          </Claim>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p>
                    <strong>Tools and methods</strong>
                    {skill.tools.join(", ")}
                    {skill.alsoKnows && <span className="skill-also">Also familiar with {skill.alsoKnows.join(", ")}</span>}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <svg className="loom-threads" viewBox={`0 0 400 ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
          {mounted && [...skills].sort((a, b) => Number(a.id === selected) - Number(b.id === selected)).map((skill) => {
            const y0 = (skills.indexOf(skill) + 0.5) * ROW;
            return skill.used.map((use) => (
              <g key={`${skill.id}-${use.place}`} data-on={skill.id === selected}>
                {STRANDS.map((s) => <path key={`a${s}`} d={strand(y0, placeY(use.place), s, 1)} className="strand-said" />)}
                {STRANDS.map((s) => <path key={`b${s}`} d={strand(y0, placeY(use.place), s, -1)} className="strand-known" />)}
              </g>
            ));
          })}
        </svg>

        <ul className="loom-places" aria-hidden="true">
          {places.map((place) => (
            <li key={place.id} data-on={current?.used.some((use) => use.place === place.id)}>
              {place.name}
            </li>
          ))}
        </ul>
      </div>

      <ul className="levels">
        <li><Level level="Daily work" />Daily work</li>
        <li><Level level="Used at work" />Used at work</li>
        <li><Level level="University project" />University project</li>
      </ul>

      <p className="skills-next">
        <Claim source="LinkedIn">
          Where I’m heading: AI quality engineering, LLM evaluation, and AI that large companies can rely on.
        </Claim>
      </p>
    </section>
  );
}
