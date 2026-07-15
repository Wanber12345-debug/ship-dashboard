export default function StatusCard({ label, value, unit, status, hint }) {
  return (
    <div className={`status-card status-${status}`}>
      <div className="status-card-top">
        <span className="status-card-label">{label}</span>
        <span className={`status-dot status-dot-${status}`} />
      </div>
      <div className="status-card-value">
        {value}
        <span className="status-card-unit">{unit}</span>
      </div>
      <p className="status-card-hint">{hint}</p>
    </div>
  );
}