import { Base, GameState, Planet, Player, StarSystem, Vector2 } from "./models";

const BASE_POSITION: Vector2 = { x: 200, y: 200 };

const seedSystems: StarSystem[] = [
  {
    id: "sol",
    name: "Sol",
    x: 200,
    y: 200,
    discovered: true,
    planets: [
      { id: "earth", name: "Earthlike", resourceType: "Iron", resourceAmount: 50 },
      { id: "mars", name: "Dust", resourceType: "Titanium", resourceAmount: 35 }
    ],
    asteroids: [
      { id: "belt-1", resourceType: "Iron", resourceAmount: 40 },
      { id: "belt-2", resourceType: "Titanium", resourceAmount: 25 }
    ]
  },
  {
    id: "vega",
    name: "Vega",
    x: 600,
    y: 150,
    discovered: false,
    planets: [
      { id: "vega-1", name: "Vega Prime", resourceType: "Iron", resourceAmount: 60 }
    ],
    asteroids: [{ id: "vega-ast-1", resourceType: "Titanium", resourceAmount: 45 }]
  },
  {
    id: "altair",
    name: "Altair",
    x: 400,
    y: 500,
    discovered: false,
    planets: [
      { id: "altair-1", name: "Altair One", resourceType: "Titanium", resourceAmount: 70 }
    ],
    asteroids: [
      { id: "altair-ast-1", resourceType: "Iron", resourceAmount: 55 },
      { id: "altair-ast-2", resourceType: "Titanium", resourceAmount: 35 }
    ]
  }
];

export function createDefaultGameState(): GameState {
  const base: Base = {
    id: "base-1",
    name: "Home Base",
    position: { ...BASE_POSITION }
  };

  const player: Player = {
    id: "player-1",
    name: "Captain",
    discoveredSystems: seedSystems.filter((s) => s.discovered).map((s) => s.id),
    base,
    ship: {
      id: "ship-1",
      name: "Starling",
      position: { ...BASE_POSITION },
      systemId: "sol",
      hull: 100,
      fuel: 100,
      cargo: [],
      cargoCapacity: 100,
      speed: 180,
      radarRange: 180,
      warpCooldown: 0,
      installedModules: []
    }
  };

  const galaxy: StarSystem[] = seedSystems.map((s) => ({
    ...s,
    planets: s.planets.map((p) => ({ ...p })),
    asteroids: s.asteroids.map((a) => ({ ...a }))
  }));

  return { player, galaxy };
}

export function cloneGameState(state: GameState): GameState {
  // Simple deep clone for immutable updates
  return JSON.parse(JSON.stringify(state));
}

export function findSystemById(state: GameState, systemId: string): StarSystem | undefined {
  return state.galaxy.find((s) => s.id === systemId);
}

export function consumeResources(
  state: GameState,
  costs: { resource: "Iron" | "Titanium" | "Fuel"; amount: number }[]
): boolean {
  const cargo = state.player.ship.cargo;
  const available = new Map<string, number>();
  cargo.forEach((item) => available.set(item.resource, (available.get(item.resource) || 0) + item.amount));

  const canAfford = costs.every((cost) => (available.get(cost.resource) || 0) >= cost.amount);
  if (!canAfford) return false;

  costs.forEach((cost) => {
    let remaining = cost.amount;
    for (const item of cargo) {
      if (item.resource === cost.resource && remaining > 0) {
        const take = Math.min(item.amount, remaining);
        item.amount -= take;
        remaining -= take;
      }
    }
  });

  return true;
}
