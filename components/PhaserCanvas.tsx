import { useEffect, useRef } from "react";
import { createPhaserGame } from "../game/phaser-config";

export default function PhaserCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let game: Phaser.Game | null = null;
    let focusTimer: NodeJS.Timeout | null = null;
    const init = async () => {
      if (!containerRef.current) return;
      const existing = (window as any).__phaserGame as Phaser.Game | undefined;

      // Reuse existing Phaser instance to avoid duplicate canvases (React strict/dev remounts)
      if (existing) {
        game = existing;
        const canvas = game.canvas as HTMLCanvasElement;
        containerRef.current.innerHTML = "";
        containerRef.current.appendChild(canvas);
        game.input.keyboard.enabled = true;
        game.scene.resume("GameScene");
        game.scale.resize(containerRef.current.clientWidth, containerRef.current.clientHeight);
      } else {
        containerRef.current.innerHTML = "";
        game = await createPhaserGame(containerRef.current);
        (window as any).__phaserGame = game;
      }

      const focusCanvas = () => {
        const canvas = containerRef.current?.querySelector("canvas") as HTMLCanvasElement | null;
        if (canvas) {
          canvas.tabIndex = 0;
          canvas.focus();
        } else {
          containerRef.current?.focus();
        }
      };
      focusCanvas();
      focusTimer = setTimeout(focusCanvas, 50);
    };
    init();
    return () => {
      if (game) {
        game.scene.pause("GameScene");
        game.input.keyboard.enabled = false;
        const canvas = game.canvas as HTMLCanvasElement | undefined;
        if (canvas && containerRef.current?.contains(canvas)) {
          containerRef.current.removeChild(canvas);
        }
      }
      if (focusTimer) clearTimeout(focusTimer);
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      className="w-full h-[70vh] outline-none"
      onClick={() => containerRef.current?.querySelector("canvas")?.focus()}
    />
  );
}
