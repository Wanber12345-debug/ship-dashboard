export default function ShipHeader({ shipName, lastUpdated, isRefreshing, onRefresh }) {
  const formattedTime = lastUpdated
    ? new Date(lastUpdated).toLocaleTimeString("en-US", { hour12: false })
    : "--:--:--";

  return (
    <header className="ship-header">
      <div className="ship-header-title">
        <span className="live-dot" />
        <div>
          <h1>{shipName}</h1>
          <p>Digital Ship Dashboard · Last updated {formattedTime}</p>
        </div>
      </div>

      <button className="refresh-button" onClick={onRefresh} disabled={isRefreshing}>
        {isRefreshing ? "Refreshing..." : "Refresh"}
      </button>
    </header>
  );
}