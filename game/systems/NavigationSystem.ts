import Phaser from "phaser";
import { GameState, StarSystem } from "../../lib/models";

type StateGetter = () => GameState | null;
type SaveFn = () => void;
type NotifyFn = (text: string, opts?: { durationMs?: number }) => void;

export class NavigationSystem {
  private readonly detectionRadius = 120;
  private lastSystemId: string | null = null;

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly getState: StateGetter,
    private readonly onSave: SaveFn,
    private readonly notify: NotifyFn
  ) {}

  update(ship: Phaser.Types.Physics.Arcade.Image | Phaser.Types.Physics.Arcade.Sprite) {
    const state = this.getState();
    if (!state) return;
    const shipData = state.player.ship;
    const radius = Math.max(this.detectionRadius, shipData.radarRange);

    for (const system of state.galaxy) {
      const dist = Phaser.Math.Distance.Between(ship.x, ship.y, system.x, system.y);
      if (dist < radius) {
        shipData.systemId = system.id;
        if (!system.discovered) {
          this.handleDiscovery(state, system);
        } else if (this.lastSystemId !== system.id) {
          this.notify(`Entered system: ${system.name}`);
        }
        this.lastSystemId = system.id;
      }
    }
  }

  private handleDiscovery(state: GameState, system: StarSystem) {
    system.discovered = true;
    if (!state.player.discoveredSystems.includes(system.id)) {
      state.player.discoveredSystems.push(system.id);
    }
    this.notify(`New System Discovered: ${system.name}`, { durationMs: 5000 });
    this.onSave();
  }
}
