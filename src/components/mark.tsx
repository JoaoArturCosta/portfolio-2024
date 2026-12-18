export function Mark({ interactive = false }: { interactive?: boolean }) {
  return (
    <svg viewBox="0 0 72 42" className="monogram" aria-hidden="true">
      <use href="/jc.svg#jc" />
      {interactive && <use className="signal-pulse" href="/jc.svg#trace" />}
    </svg>
  );
}
