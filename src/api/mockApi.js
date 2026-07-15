const SHIP_NAME = "MV Aurora";

function randomBetween(min, max) {
  return Math.round(min + Math.random() * (max - min));
}

function generateReading() {
  const engineTemp = randomBetween(72, 112);
  const fuelLevel = randomBetween(5, 100);

  const maintenancePool = ["Operational", "Scheduled Check", "Under Maintenance"];
  const maintenanceStatus =
    maintenancePool[randomBetween(0, maintenancePool.length - 1)];

  return {
    shipName: SHIP_NAME,
    engineTemp,
    fuelLevel,
    maintenanceStatus,
    lastUpdated: new Date().toISOString(),
  };
}

export function fetchShipStatus() {
  return new Promise((resolve, reject) => {
    const delay = randomBetween(500, 1200);

    setTimeout(() => {
      if (Math.random() < 0.08) {
        reject(new Error("Unable to reach ship sensor gateway, please retry"));
        return;
      }
      resolve(generateReading());
    }, delay);
  });
}