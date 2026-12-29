"use client";

import { useRef, useState } from "react";
import { certificates, roles } from "@/content/profile";
import { useSeen } from "@/lib/useSeen";
import { Claim } from "./Claim";
import { RegisterHeading } from "./RegisterHeading";

const START = 2018;
const END = 2027;
const x = (year: number) => ((year - START) / (END - START)) * 1000;

const LANES = ["Studying", "Testing", "Building", "Selling"];
const LANE = 100;
const mid = (lane: number) => (lane + 0.5) * LANE;

/** Which lanes each role ran through. Al Essa weaves between two. */
const course: Record<string, number[]> = {
  bahria: [0],
  afiniti: [1],
  emzee: [2],
  alessa: [1, 2],
  imrisecom: [3],
};

function ribbon(from: number, to: number, lanes: number[], k: number, count: number) {
  const x0 = x(from);
  const x1 = x(to);
  const steps = Math.max(10, Math.round((x1 - x0) / 7));
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const px = x0 + ((x1 - x0) * i) / steps;
    const spread = (k / (count - 1) - 0.5) * 2;
    let y: number;
    if (lanes.length === 2) {
      const phase = ((px - x0) / 1000) * Math.PI * 6.2 + (k % 2 ? Math.PI : 0);
      y = (mid(lanes[0]) + mid(lanes[1])) / 2 + Math.cos(phase) * -(LANE / 2) + spread * 17;
    } else {
      y = mid(lanes[0]) + spread * (19 + 5 * Math.sin(px * 0.045 + k * 0.5));
    }
    points.push(`${px.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}

export function About({ now }: { now: number }) {
  const [selected, setSelected] = useState("alessa");
  const plot = useRef<HTMLDivElement>(null);
  useSeen(plot);

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <header className="lead">
        <RegisterHeading id="about-title">First I learned to test software, then to build it</RegisterHeading>
      </header>

      <div className="story">
        <p>
          <Claim source="CV and LinkedIn">
            In 2020 I was an intern at Afiniti, testing customer care software. Two years later I was at EmZee
            Communications, building React interfaces.
          </Claim>{" "}
          <Claim source="CV and LinkedIn">
            Since October 2022 I’ve done both for Al Essa Company, a business in Riyadh, working remotely from Pakistan.
          </Claim>
        </p>
        <p>
          Having built software changes how I test it.{" "}
          <Claim source="LinkedIn">
            I can follow a fault through the screen, the API and the data, and tell a developer where it starts.
          </Claim>
        </p>
        <p>
          What interests me now is AI. When ordinary software breaks, you usually notice. When an AI is wrong, it sounds
          exactly as sure as when it’s right, and someone has to check.
        </p>
      </div>

      <div className="years">
        <div className="years-chart">
          <ol className="years-lanes">
            {LANES.map((lane) => <li key={lane}>{lane}</li>)}
          </ol>
          <div className="years-plot" ref={plot}>
            <svg viewBox={`0 0 1000 ${LANES.length * LANE}`} preserveAspectRatio="none" aria-hidden="true">
              {Array.from({ length: END - START + 1 }, (_, i) => (
                <line key={i} x1={x(START + i)} x2={x(START + i)} y1="0" y2={LANES.length * LANE} className="year-line" />
              ))}
              {roles.map((role) => {
                const lanes = course[role.id];
                const count = lanes.length === 2 ? 18 : 11;
                return (
                  <g key={role.id} className="ribbon" data-on={role.id === selected} onClick={() => setSelected(role.id)}>
                    <rect
                      x={x(role.from)} width={x(role.to ?? now) - x(role.from)}
                      y={lanes[0] * LANE + 6} height={lanes.length * LANE - 12} fill="transparent"
                    />
                    {Array.from({ length: count }, (_, k) => (
                      <path key={k} d={ribbon(role.from, role.to ?? now, lanes, k, count)} />
                    ))}
                  </g>
                );
              })}
            </svg>
            <ul className="years-names" aria-hidden="true">
              {roles.map((role) => (
                <li
                  key={role.id}
                  data-on={role.id === selected}
                  data-role={role.id}
                  style={{ left: `${x(role.from) / 10}%`, top: `${(course[role.id][0] / LANES.length) * 100}%` }}
                >
                  {role.short}
                </li>
              ))}
            </ul>
            <ol className="years-ticks" aria-hidden="true">
              {Array.from({ length: END - START }, (_, i) => (
                <li key={i}><span>20</span>{START + i - 2000}</li>
              ))}
            </ol>
          </div>
        </div>

        <ol className="roles">
          {roles.map((role) => (
            <li key={role.id} data-on={role.id === selected}>
              <p className="role-when">{role.when}</p>
              <div>
                <h3>
                  <button type="button" aria-pressed={role.id === selected} onClick={() => setSelected(role.id)}>
                    {role.title}
                  </button>
                </h3>
                <p><Claim source={role.source}>{role.org}</Claim></p>
              </div>
              <ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </li>
          ))}
          <li>
            <p className="role-when">2020 to 2022</p>
            <h3>Certificates</h3>
            <ul>
              {certificates.map((c) => (
                <li key={c.name}><Claim source="LinkedIn">{c.name}, {c.by}, {c.year}</Claim></li>
              ))}
            </ul>
          </li>
        </ol>
      </div>
    </section>
  );
}
