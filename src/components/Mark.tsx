/** The mark: two printed discs. Where they overlap, they agree. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="mark">
      <circle cx="11.5" cy="16" r="10" className="mark-said" />
      <circle cx="20.5" cy="16" r="10" className="mark-known" />
    </svg>
  );
}
