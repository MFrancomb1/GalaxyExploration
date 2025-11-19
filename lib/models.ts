export interface Vector2 {
  x: number;
  y: number;
}

export type ResourceType = "Iron" | "Titanium" | "Fuel";

export interface CargoItem {
  resource: ResourceType;
  amount: number;
}

export interface ResourceCost {
  resource: ResourceType;
  amount: number;
}

export interface UpgradeEffect {
  cargoBonus?: number;
  speedBonus?: number;
  radarBonus?: number;
}

export interface UpgradeModule {
  id: string;
  type: "Cargo" | "Speed" | "Sensor";
  cost: ResourceCost[];
  effect: UpgradeEffect;
}

export interface Ship {
  id: string;
  name: string;
  position: Vector2;
  systemId: string | null;
  hull: number;
  fuel: number;
  cargo: CargoItem[];
  cargoCapacity: number;
  speed: number;
  radarRange: number;
  warpCooldown: number;
  installedModules?: string[]; // optional tracking for installed upgrades
}

export interface Base {
  id: string;
  name: string;
  position: Vector2;
}

export interface Player {
  id: string;
  name: string;
  ship: Ship;
  discoveredSystems: string[];
  base: Base;
}

export interface Planet {
  id: string;
  name: string;
  resourceType: ResourceType;
  resourceAmount: number;
}

export interface Asteroid {
  id: string;
  resourceType: ResourceType;
  resourceAmount: number;
}

export interface StarSystem {
  id: string;
  name: string;
  x: number;
  y: number;
  discovered: boolean;
  planets: Planet[];
  asteroids: Asteroid[];
}

export interface GameState {
  player: Player;
  galaxy: StarSystem[];
}
