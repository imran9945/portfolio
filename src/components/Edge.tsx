/** Engravers build tone from line weight. This is how one ground becomes the next. */
export function Edge({ to, out = false }: { to: string; out?: boolean }) {
  const lines = 13;
  const wave = (y: number, k: number) => {
    const points = Array.from({ length: 25 }, (_, i) => {
      const x = (i / 24) * 1200;
      const lift = 5 * Math.sin(x * 0.0072 + 0.6) + 2.4 * Math.sin(x * 0.019 + k * 0.12);
      return `${x.toFixed(0)} ${(y + lift).toFixed(1)}`;
    });
    return `M${points.join("L")}`;
  };
  return (
    <svg className={out ? "edge edge-out" : "edge"} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" style={{ color: to }}>
      {Array.from({ length: lines }, (_, i) => (
        <path key={i} d={wave(8 + i * 9, i)} fill="none" stroke="currentColor" strokeWidth={0.5 + (i / (lines - 1)) ** 1.6 * 10.5} />
      ))}
      <rect x="0" y="108" width="1200" height="13" fill="currentColor" />
    </svg>
  );
}
