export function getEngineStatus(temp) {
  if (temp >= 100) return "danger";
  if (temp >= 90) return "warning";
  return "normal";
}

export function getFuelStatus(level) {
  if (level <= 15) return "danger";
  if (level <= 35) return "warning";
  return "normal";
}

export function getMaintenanceStatus(status) {
  if (status === "Under Maintenance") return "warning";
  if (status === "Scheduled Check") return "info";
  return "normal";
}

export function buildAlerts(data) {
  const alerts = [];

  const engineStatus = getEngineStatus(data.engineTemp);
  if (engineStatus === "danger") {
    alerts.push({
      level: "danger",
      message: `Engine temperature too high (${data.engineTemp}°C), check cooling system immediately`,
    });
  } else if (engineStatus === "warning") {
    alerts.push({
      level: "warning",
      message: `Engine temperature elevated (${data.engineTemp}°C), keep monitoring`,
    });
  }

  const fuelStatus = getFuelStatus(data.fuelLevel);
  if (fuelStatus === "danger") {
    alerts.push({
      level: "danger",
      message: `Fuel level critically low (${data.fuelLevel}%), refuel as soon as possible`,
    });
  } else if (fuelStatus === "warning") {
    alerts.push({
      level: "warning",
      message: `Fuel level low (${data.fuelLevel}%)`,
    });
  }

  if (data.maintenanceStatus === "Under Maintenance") {
    alerts.push({
      level: "info",
      message: "Ship is currently under maintenance, some systems may be offline",
    });
  }

  return alerts;
}