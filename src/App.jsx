import { useEffect, useState, useCallback } from 'react';
import { fetchShipStatus } from './api/mockApi';
import { buildAlerts, getEngineStatus, getFuelStatus } from './utils/alerts';
import ShipHeader from './components/ShipHeader';
import StatusCard from './components/StatusCard';
import MaintenancePanel from './components/MaintenancePanel';
import AlertsPanel from './components/AlertsPanel';
import './App.css';

const AUTO_REFRESH_MS = 10000;

export default function App() {
  const [shipData, setShipData] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(() => {
    setIsRefreshing(true);
    fetchShipStatus()
      .then((data) => {
        setShipData(data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setIsRefreshing(false);
      });
  }, []);

  useEffect(() => {
    loadData();
    const timer = setInterval(loadData, AUTO_REFRESH_MS);
    return () => clearInterval(timer);
  }, [loadData]);

  if (!shipData && isRefreshing) {
    return (
      <div className="center-screen">
        <div className="loading-spinner" />
        <p>Connecting to ship sensors...</p>
      </div>
    );
  }

  if (!shipData && error) {
    return (
      <div className="center-screen">
        <p style={{ color: '#f87171' }}>⚠ {error}</p>
        <button className="refresh-button" onClick={loadData}>Retry</button>
      </div>
    );
  }

  const alerts = buildAlerts(shipData);

  return (
    <div style={{ padding: '40px' }}>
      <ShipHeader
        shipName={shipData.shipName}
        lastUpdated={shipData.lastUpdated}
        isRefreshing={isRefreshing}
        onRefresh={loadData}
      />

      {error && (
        <div className="banner-warning">
          ⚠ Last refresh failed ({error}), showing last known data
        </div>
      )}

      <div className="cards-grid">
        <StatusCard
          label="Engine Temperature"
          value={shipData.engineTemp}
          unit="°C"
          status={getEngineStatus(shipData.engineTemp)}
          hint="Normal range: below 90°C"
        />
        <StatusCard
          label="Fuel Level"
          value={shipData.fuelLevel}
          unit="%"
          status={getFuelStatus(shipData.fuelLevel)}
          hint="Alert triggers below 35%"
        />
      </div>

      <MaintenancePanel status={shipData.maintenanceStatus} />
      <AlertsPanel alerts={alerts} />
    </div>
  );
}