export interface KpiCardProps {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
}

export function KpiCard({ label, value, delta, positive = true }: KpiCardProps) {
  return (
    <article className="kpi-card">
      <span className="kpi-label">{label}</span>
      <strong className="kpi-value">{value}</strong>
      <span className={`kpi-delta ${positive ? 'up' : 'down'}`}>{delta}</span>
    </article>
  );
}
