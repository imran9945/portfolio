"use client";

import { useRef, useState } from "react";
import { Claim } from "./Claim";
import { useMounted } from "@/lib/useMounted";
import { RegisterHeading } from "./RegisterHeading";

type Point = { x: number; y: number };

const W = 1400;
const H = 860;
/** The words sit on the left of the map, so the town that matters starts here. */
const WEST = 780;
const RING = 27;
const mechanics: Point[] = [
  { x: 800, y: 175 },
  { x: 1225, y: 165 },
  { x: 900, y: 440 },
  { x: 805, y: 650 },
  { x: 1255, y: 610 },
];

/** The town: engraved streets that bend round each other. */
const streets = (() => {
  const paths: string[] = [];
  for (let i = -2; i < 64; i++) {
    const across: string[] = [];
    for (let k = 0; k <= 48; k++) {
      const x = (k / 48) * W;
      across.push(`${x.toFixed(0)} ${(i * 14 + 13 * Math.sin(x * 0.009 + i * 0.11) + 6 * Math.sin(x * 0.019)).toFixed(1)}`);
    }
    paths.push(`M${across.join("L")}`);
  }
  return paths.join("");
})();

const crossings = [235, 510, 720].map((y0, i) => {
  const along: string[] = [];
  for (let k = 0; k <= 24; k++) {
    const x = (k / 24) * W;
    along.push(`${x.toFixed(0)} ${(y0 + 34 * Math.sin(x * 0.006 + i * 2.1)).toFixed(1)}`);
  }
  return `M${along.join("L")}`;
});

const roads = [150, 400, 640, 830, 1060, 1300].map((x0, i) => {
  const down: string[] = [];
  for (let k = 0; k <= 24; k++) {
    const y = (k / 24) * H;
    down.push(`${(x0 + 26 * Math.sin(y * 0.008 + i * 1.3)).toFixed(1)} ${y.toFixed(0)}`);
  }
  return `M${down.join("L")}`;
});

function ring(c: Point, r: number) {
  const points: string[] = [];
  for (let i = 0; i <= 90; i++) {
    const a = (i / 90) * Math.PI * 2;
    const wobble = r + 2.4 * Math.sin(a * 14 + r * 0.08);
    points.push(`${(c.x + Math.cos(a) * wobble).toFixed(1)} ${(c.y + Math.sin(a) * wobble).toFixed(1)}`);
  }
  return `M${points.join("L")}Z`;
}

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export function Torque() {
  const svg = useRef<SVGSVGElement>(null);
  const [car, setCar] = useState<Point>({ x: 1070, y: 330 });
  const [trip, setTrip] = useState(0);
  const mounted = useMounted();

  const nearest = mechanics.reduce((best, m) => (distance(m, car) < distance(best, car) ? m : best));
  const reach = distance(nearest, car);
  const rings = Array.from({ length: Math.max(1, Math.ceil(reach / RING)) }, (_, i) =>
    Math.min((i + 1) * RING, reach),
  );
  // Print the car's label on the side away from the route, so the two labels never meet.
  const labelY = nearest.y < car.y ? car.y + 40 : car.y - 28;
  const found = rings.length * 70 + 120;

  const breakDown = (point: Point) => {
    setCar(point);
    setTrip((n) => n + 1);
  };
  const tap = (event: React.MouseEvent) => {
    const matrix = svg.current?.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    breakDown({ x: Math.min(W - 70, Math.max(WEST + 20, p.x)), y: Math.min(H - 170, Math.max(120, p.y)) });
  };
  const anywhere = () => {
    let point = car;
    while (distance(point, car) < 180) {
      point = { x: WEST + 40 + Math.random() * (W - WEST - 130), y: 140 + Math.random() * (H - 330) };
    }
    breakDown(point);
  };

  return (
    <section id="torque" className="torque" aria-labelledby="torque-title">
      <figure className="torque-map">
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMaxYMid slice" onClick={tap} aria-hidden="true">
          {mounted && (
            <>
              <path d={streets} className="street" />
              {[...roads, ...crossings].map((d) => <path key={d} d={d} className="road" />)}
            </>
          )}
          {mechanics.map((m) => <circle key={m.x} cx={m.x} cy={m.y} r="17" className="mechanic" data-near={m === nearest} />)}
          <g key={trip}>
            {rings.map((r, i) => (
              <path key={i} d={ring(car, r)} className="ring" style={{ animationDelay: `${i * 70}ms` }} />
            ))}
            <line x1={nearest.x} y1={nearest.y} x2={car.x} y2={car.y} className="route" pathLength={1} style={{ animationDelay: `${found}ms` }} />
            <circle cx={car.x} cy={car.y} r="17" className="car" />
            <circle
              cx={nearest.x} cy={nearest.y} r="17" className="mechanic mechanic-moving"
              style={{ "--dx": `${car.x - nearest.x}px`, "--dy": `${car.y - nearest.y}px`, animationDelay: `${found + 350}ms` } as React.CSSProperties}
            />
            <text x={car.x} y={labelY} className="map-label" style={{ "--late": `${found + 1300}ms` } as React.CSSProperties}>
              <tspan className="label-you">You</tspan>
              <tspan x={car.x} className="label-met">You and your mechanic</tspan>
            </text>
          </g>
          {mechanics.map((m) => (
            <text key={m.x} x={m.x} y={m === nearest && m.y < car.y ? m.y - 28 : m.y + 40} className="map-label" data-near={m === nearest}>
              {m === nearest ? "Nearest" : "Mechanic"}
            </text>
          ))}
        </svg>
        <figcaption>
          <span role="status" className="visually-hidden">{trip > 0 ? "Nearest mechanic found and sent to you." : ""}</span>
          <button type="button" className="button" onClick={anywhere}>Break down somewhere else</button>
          <span>Or tap the map. The circle grows until it meets the closest mechanic. I drew this to explain the idea, it isn’t the app itself.</span>
        </figcaption>
      </figure>

      <div className="torque-text">
        <RegisterHeading id="torque-title">Torque finds you a mechanic</RegisterHeading>
        <p>
          <Claim source="CV and LinkedIn">
            My university project was an Android app for people stuck at the roadside. You ask for help, and it connects
            you with a mechanic nearby, the way a taxi app finds you a driver.
          </Claim>
        </p>
        <dl>
          <div>
            <dt>What I did</dt>
            <dd><Claim source="LinkedIn">Designed the request flow, worked on the screens, and built the location features</Claim></dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd><Claim source="LinkedIn">Java, Android Studio and location services</Claim></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
