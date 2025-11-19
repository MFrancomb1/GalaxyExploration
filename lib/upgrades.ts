import { UpgradeModule } from "./models";

export const availableUpgrades: UpgradeModule[] = [
  {
    id: "cargo-mk1",
    type: "Cargo",
    cost: [
      { resource: "Iron", amount: 40 },
      { resource: "Titanium", amount: 10 }
    ],
    effect: {
      cargoBonus: 50
    }
  },
  {
    id: "speed-mk1",
    type: "Speed",
    cost: [
      { resource: "Iron", amount: 20 },
      { resource: "Titanium", amount: 25 }
    ],
    effect: {
      speedBonus: 40
    }
  },
  {
    id: "sensor-mk1",
    type: "Sensor",
    cost: [
      { resource: "Iron", amount: 25 },
      { resource: "Titanium", amount: 15 }
    ],
    effect: {
      radarBonus: 80
    }
  }
];
