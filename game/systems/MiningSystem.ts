import Phaser from "phaser";
import { Asteroid, GameState, Planet, ResourceType } from "../../lib/models";

type StateGetter = () => GameState | null;
type SaveFn = () => void;
type NotifyFn = (text: string) => void;

export interface MineableNode {
  id: string;
  kind: "planet" | "asteroid";
  resourceType: ResourceType;
  source: Planet | Asteroid;
  sprite: Phaser.GameObjects.Image;
}

export class MiningSystem {
  private keyMine: Phaser.Input.Keyboard.Key;
  private prompt: Phaser.GameObjects.Text;
  private readonly mineRange = 80;

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly getState: StateGetter,
    private readonly nodes: MineableNode[],
    private readonly onSave: SaveFn,
    private readonly notify: NotifyFn
  ) {
    this.keyMine = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    this.prompt = this.scene.add.text(0, 0, "", {
      fontSize: "12px",
      color: "#19d3c5",
      stroke: "#0b1221",
      strokeThickness: 1
    });
    this.prompt.setScrollFactor(0);
    this.prompt.setOrigin(0.5, 1);
  }

  update(ship: Phaser.Types.Physics.Arcade.Image | Phaser.Types.Physics.Arcade.Sprite) {
    const state = this.getState();
    if (!state) return;
    const { width, height } = this.scene.scale;
    this.prompt.setPosition(width / 2, height - 44);
    const target = this.findNearbyNode(ship);
    if (!target) {
      this.prompt.setText("");
      return;
    }

    const sourceAmount = target.source.resourceAmount;
    if (sourceAmount <= 0) {
      this.prompt.setText("");
      return;
    }

    this.prompt.setText("Press E to collect");

    if (Phaser.Input.Keyboard.JustDown(this.keyMine)) {
      const amount = this.mineAmount(state, target);
      if (amount > 0) {
        const message = `Collected +${amount} ${target.resourceType}`;
        this.notify(message);
        this.prompt.setText(message);
        this.onSave();
        this.scene.time.delayedCall(1200, () => {
          this.prompt.setText("");
        });
      } else {
        this.notify("Cargo full");
      }
    }
  }

  private findNearbyNode(ship: Phaser.Types.Physics.Arcade.Image | Phaser.Types.Physics.Arcade.Sprite) {
    return this.nodes.find((n) => {
      const dist = Phaser.Math.Distance.Between(ship.x, ship.y, n.sprite.x, n.sprite.y);
      return dist <= this.mineRange;
    });
  }

  private mineAmount(state: GameState, node: MineableNode): number {
    const ship = state.player.ship;
    const cargoUsed = ship.cargo.reduce((sum, item) => sum + item.amount, 0);
    const freeSpace = ship.cargoCapacity - cargoUsed;
    if (freeSpace <= 0) return 0;

    const available = node.source.resourceAmount;
    const collected = Math.min(10, freeSpace, available);
    node.source.resourceAmount -= collected;

    const existing = ship.cargo.find((c) => c.resource === node.resourceType);
    if (existing) {
      existing.amount += collected;
    } else {
      ship.cargo.push({ resource: node.resourceType, amount: collected });
    }
    return collected;
  }
}
