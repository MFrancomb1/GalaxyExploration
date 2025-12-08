import Phaser from "phaser";
import { GameState } from "../../lib/models";

type StateGetter = () => GameState | null;
type SaveFn = () => void;
type NotifyFn = (text: string) => void;

export class WarpSystem {
  private warpKey: Phaser.Input.Keyboard.Key;
  private confirmKey: Phaser.Input.Keyboard.Key;
  private cancelKey: Phaser.Input.Keyboard.Key;
  private prompt: Phaser.GameObjects.Text;
  private awaitingConfirm = false;
  private readonly cooldownSeconds = 12;

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly getState: StateGetter,
    private readonly onSave: SaveFn,
    private readonly notify: NotifyFn
  ) {
    this.warpKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
    this.confirmKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Y);
    this.cancelKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.N);
    this.prompt = this.scene.add.text(0, 0, "", {
      fontSize: "12px",
      color: "#94a3b8"
    });
    this.prompt.setScrollFactor(0);
    this.prompt.setOrigin(0.5, 1);
  }

  update(ship: Phaser.Types.Physics.Arcade.Image | Phaser.Types.Physics.Arcade.Sprite, delta: number) {
    const state = this.getState();
    if (!state) return;
    const data = state.player.ship;
    const { width, height } = this.scene.scale;
    this.prompt.setPosition(width / 2, height - 64);

    if (data.warpCooldown > 0) {
      data.warpCooldown = Math.max(0, data.warpCooldown - delta / 1000);
    }

    if (Phaser.Input.Keyboard.JustDown(this.warpKey)) {
      if (data.warpCooldown > 0) {
        this.notify("Warp recharging");
      } else {
        this.awaitingConfirm = true;
        this.prompt.setText("Warp back to base? (Y/N)");
      }
    }

    if (this.awaitingConfirm && Phaser.Input.Keyboard.JustDown(this.cancelKey)) {
      this.awaitingConfirm = false;
      this.prompt.setText("");
    }

    if (this.awaitingConfirm && Phaser.Input.Keyboard.JustDown(this.confirmKey)) {
      this.awaitingConfirm = false;
      this.prompt.setText("");
      this.executeWarp(state, ship);
    }
  }

  private executeWarp(state: GameState, ship: Phaser.Types.Physics.Arcade.Image | Phaser.Types.Physics.Arcade.Sprite) {
    const player = state.player;
    const base = player.base;
    player.ship.position = { ...base.position };
    ship.setPosition(base.position.x, base.position.y);
    const nearestSystem = state.galaxy.reduce((closest, current) => {
      const distance = Phaser.Math.Distance.Between(base.position.x, base.position.y, current.x, current.y);
      if (!closest) return { system: current, distance };
      return distance < closest.distance ? { system: current, distance } : closest;
    }, null as { system: typeof state.galaxy[number]; distance: number } | null);
    if (nearestSystem) {
      player.ship.systemId = nearestSystem.system.id;
    }
    player.ship.warpCooldown = this.cooldownSeconds;
    player.ship.fuel = 100;
    this.notify("Arrived at Base");
    this.onSave();
  }
}
