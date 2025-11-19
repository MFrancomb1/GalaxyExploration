import { createGameConfig } from "./scenes/GameScene";

export async function createPhaserGame(container: HTMLDivElement) {
  if (typeof window === "undefined") return null;
  const Phaser = (await import("phaser")).default;
  const config = createGameConfig(Phaser, container);
  const game = new Phaser.Game(config);
  return game;
}
