export default function AlertsPanel({ alerts }) {
  return (
    <section className="alerts-panel">
      <h2>Alerts & Notifications</h2>

      {alerts.length === 0 ? (
        <div className="alerts-empty">
          <span className="status-dot status-dot-normal" />
          No active alerts, all systems normal
        </div>
      ) : (
        <ul className="alerts-list">
          {alerts.map((alert, index) => (
            <li key={index} className={`alert-item alert-${alert.level}`}>
              <span className={`status-dot status-dot-${alert.level}`} />
              {alert.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}