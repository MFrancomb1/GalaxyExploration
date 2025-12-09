import Phaser from "phaser";
import { GameState, StarSystem } from "../../lib/models";
import { loadGameState, saveGameState } from "../../lib/state";
import { NavigationSystem } from "../systems/NavigationSystem";
import { MineableNode, MiningSystem } from "../systems/MiningSystem";
import { WarpSystem } from "../systems/WarpSystem";

export function createGameConfig(PhaserLib: typeof Phaser, parent: HTMLDivElement): Phaser.Types.Core.GameConfig {
  const width = parent.clientWidth || window.innerWidth || 800;
  const height = parent.clientHeight || window.innerHeight || 600;
  return {
    type: PhaserLib.AUTO,
    width,
    height,
    parent,
    backgroundColor: "#0b1221",
    physics: {
      default: "arcade",
      arcade: {
        gravity: { y: 0 },
        debug: false
      }
    },
    scene: [GameScene]
  };
}

export class GameScene extends Phaser.Scene {
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: Record<"W" | "A" | "S" | "D", Phaser.Input.Keyboard.Key>;
  private state: GameState | null = null;
  private navigation?: NavigationSystem;
  private mining?: MiningSystem;
  private warp?: WarpSystem;
  private shipSprite!: Phaser.Types.Physics.Arcade.Image;
  private mineables: MineableNode[] = [];
  private hudText!: Phaser.GameObjects.Text;
  private activateText?: Phaser.GameObjects.Text;

  constructor() {
    super("GameScene");
  }

  preload() {
    // Use relative paths so Phaser grabs files from Next public/assets correctly
    this.load.image("ship", "assets/ship.png");
    this.load.image("planet", "assets/planet.png");
    this.load.image("asteroid", "assets/asteroid.png");
    this.load.image("starfield", "assets/starfield.png");
    this.load.image("base", "assets/base.png");
  }

  async create() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys("W,A,S,D") as Record<"W" | "A" | "S" | "D", Phaser.Input.Keyboard.Key>;
    // Keep keyboard responsive after SPA navigation
    this.input.keyboard.enabled = true;
    this.input.keyboard.addCapture([
      Phaser.Input.Keyboard.KeyCodes.W,
      Phaser.Input.Keyboard.KeyCodes.A,
      Phaser.Input.Keyboard.KeyCodes.S,
      Phaser.Input.Keyboard.KeyCodes.D,
      Phaser.Input.Keyboard.KeyCodes.UP,
      Phaser.Input.Keyboard.KeyCodes.DOWN,
      Phaser.Input.Keyboard.KeyCodes.LEFT,
      Phaser.Input.Keyboard.KeyCodes.RIGHT,
      Phaser.Input.Keyboard.KeyCodes.E,
      Phaser.Input.Keyboard.KeyCodes.SHIFT
    ]);
    this.input.on("pointerdown", () => {
      this.input.keyboard.enabled = true;
      this.focusCanvas();
    });
    this.events.on(Phaser.Scenes.Events.WAKE, () => {
      this.input.keyboard.enabled = true;
      this.focusCanvas();
    });

    this.hudText = this.add.text(16, 16, "Initializing...", {
      fontSize: "12px",
      color: "#e2e8f0"
    });
    this.hudText.setScrollFactor(0);
    this.hudText.setOrigin(0.5, 1);

    await this.initializeState();
    this.focusCanvas();

    // Require a click to ensure focus after navigation
    const { width, height } = this.scale;
    this.activateText = this.add
      .text(width / 2, height / 2, "Click to activate controls", {
        fontSize: "14px",
        color: "#19d3c5",
        backgroundColor: "rgba(0,0,0,0.4)",
        padding: { x: 12, y: 8 }
      })
      .setOrigin(0.5)
      .setScrollFactor(0);
    this.input.once("pointerdown", () => {
      this.activateText?.destroy();
      this.activateText = undefined;
      this.input.keyboard.enabled = true;
      this.focusCanvas();
    });
  }

  private async initializeState() {
    this.state = await loadGameState();
    if (!this.state) return;

    const worldSize = 2000;
    this.physics.world.setBounds(-worldSize / 2, -worldSize / 2, worldSize * 2, worldSize * 2);
    this.cameras.main.setBounds(-worldSize / 2, -worldSize / 2, worldSize * 2, worldSize * 2);

    // Starfield background
    this.add
      .tileSprite(0, 0, worldSize * 2, worldSize * 2, "starfield")
      .setOrigin(0.5, 0.5)
      .setScrollFactor(0.2);

    const ship = this.physics.add.image(this.state.player.ship.position.x, this.state.player.ship.position.y, "ship");
    ship.setDamping(true);
    ship.setDrag(0.95);
    ship.setMaxVelocity(400);
    ship.setScale(1.4);
    this.shipSprite = ship;

    this.createGalaxyObjects(this.state.galaxy);

    this.cameras.main.startFollow(ship, true, 0.08, 0.08);
    this.cameras.main.setZoom(1.1);

    this.navigation = new NavigationSystem(this, () => this.state, () => this.saveState(), (msg, opts) =>
      this.notify(msg, opts?.durationMs ?? 2000)
    );
    this.mining = new MiningSystem(this, () => this.state, this.mineables, () => this.saveState(), (m) =>
      this.notify(m)
    );
    this.warp = new WarpSystem(this, () => this.state, () => this.saveState(), (m) => this.notify(m));

    this.hudText.setText("WASD/Arrows move -> E to mine -> Shift to warp");
  }

  private createGalaxyObjects(systems: StarSystem[]) {
    systems.forEach((system) => {
      this.add.image(system.x, system.y, "planet").setScale(1.2).setAlpha(system.discovered ? 1 : 0.5);
      system.asteroids.forEach((ast, idx) => {
        const sprite = this.physics.add.image(system.x + 40 * (idx + 1), system.y + 30, "asteroid");
        sprite.setScale(0.8);
        this.mineables.push({
          id: ast.id,
          kind: "asteroid",
          resourceType: ast.resourceType,
          source: ast,
          sprite
        });
      });
      system.planets.forEach((planet, idx) => {
        const sprite = this.physics.add.image(system.x - 50 * (idx + 1), system.y - 30, "planet");
        sprite.setScale(0.9);
        this.mineables.push({
          id: planet.id,
          kind: "planet",
          resourceType: planet.resourceType,
          source: planet,
          sprite
        });
      });
    });

    const basePos = this.state?.player.base.position;
    if (basePos) {
      this.add.image(basePos.x, basePos.y, "base").setScale(1.1);
    }
  }

  update(_time: number, delta: number) {
    if (!this.state || !this.shipSprite) return;
    const { width, height } = this.scale;
    this.hudText.setPosition(width / 2, height - 16);
    const ship = this.state.player.ship;
    const speed = ship.speed * (ship.fuel <= 0 ? 0.4 : 1);
    let vx = 0;
    let vy = 0;
    if (this.cursors.left.isDown || this.wasd.A.isDown) vx = -1;
    if (this.cursors.right.isDown || this.wasd.D.isDown) vx = 1;
    if (this.cursors.up.isDown || this.wasd.W.isDown) vy = -1;
    if (this.cursors.down.isDown || this.wasd.S.isDown) vy = 1;

    this.shipSprite.setVelocity(vx * speed, vy * speed);
    if (vx !== 0 || vy !== 0) {
      ship.fuel = Math.max(0, ship.fuel - delta * 0.01);
    }

    ship.position = { x: this.shipSprite.x, y: this.shipSprite.y };

    this.navigation?.update(this.shipSprite);
    this.mining?.update(this.shipSprite);
    this.warp?.update(this.shipSprite, delta);
  }

  private async saveState() {
    if (!this.state) return;
    this.state = await saveGameState(this.state);
  }

  private notify(text: string, durationMs = 2000) {
    this.hudText.setText(text);
    const { width, height } = this.scale;
    const centerMsg = this.add
      .text(width / 2, height / 2, text, {
        fontSize: "18px",
        color: "#19d3c5",
        stroke: "#0b1221",
        strokeThickness: 2
      })
      .setOrigin(0.5)
      .setScrollFactor(0);
    this.tweens.add({
      targets: centerMsg,
      alpha: 0,
      duration: durationMs,
      ease: "Quad.easeOut",
      onComplete: () => centerMsg.destroy()
    });
    this.time.delayedCall(durationMs, () => {
      this.hudText.setText("WASD/Arrows move -> E to mine -> Shift to warp");
    });
  }

  private focusCanvas() {
    const canvas = this.game.canvas as HTMLCanvasElement | undefined;
    if (canvas) {
      canvas.tabIndex = 0;
      canvas.focus();
    }
  }
}
