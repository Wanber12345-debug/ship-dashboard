export default function MaintenancePanel({ status }) {
  let level = "normal";
  if (status === "Under Maintenance") level = "warning";
  else if (status === "Scheduled Check") level = "info";

  return (
    <section className={`maintenance-panel maintenance-${level}`}>
      <div>
        <p className="maintenance-label">Maintenance Status</p>
        <p className="maintenance-value">{status}</p>
      </div>
      <span className={`status-pill status-pill-${level}`}>
        {level === "normal" && "Normal"}
        {level === "warning" && "Needs Attention"}
        {level === "info" && "Scheduled"}
      </span>
    </section>
  );
}