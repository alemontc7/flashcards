import "./progress.css";

type ProgressProps = {
  learned: number;
  total: number;
  className?: string;
};

export default function Progress({ learned, total}: ProgressProps) {
  const safeTotal = Math.max(total, 1);
  const pct = Math.max(0, Math.min(100, Math.round((learned / safeTotal) * 100)));

  return (
    <section className="progress">
      <p id="progress-label" className="progress__label">
        {learned} of {total} cards learned
      </p>

      <div
        className="progress__track"
        aria-valuemin={0}
        aria-valuemax={safeTotal}
        aria-valuenow={learned}
        aria-valuetext={`${pct}%`}
      >
        <div className="progress__bar" style={{ width: `${pct}%` }} />
      </div>
    </section>
  );
}
