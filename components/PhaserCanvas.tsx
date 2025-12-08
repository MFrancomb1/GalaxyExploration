import { useEffect, useRef } from "react";
import { createPhaserGame } from "../game/phaser-config";

export default function PhaserCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let focusTimer: NodeJS.Timeout | null = null;
    let mounted = true;
    const init = async () => {
      if (!containerRef.current) return;
      const container = containerRef.current;
      container.innerHTML = "";

      let game = (window as any).__phaserGame as Phaser.Game | undefined;
      if (!game) {
        game = await createPhaserGame(container);
        (window as any).__phaserGame = game;
      } else {
        // Reattach existing canvas and resume
        const canvas = game.canvas as HTMLCanvasElement;
        if (canvas.parentNode && canvas.parentNode !== container) {
          (canvas.parentNode as HTMLElement).removeChild(canvas);
        }
        container.appendChild(canvas);
        game.scene.resume("GameScene");
        game.input.keyboard.enabled = true;
        game.scale.resize(container.clientWidth || 800, container.clientHeight || 600);
      }

      const focusCanvas = () => {
        const canvas = container.querySelector("canvas") as HTMLCanvasElement | null;
        if (canvas) {
          canvas.tabIndex = 0;
          canvas.focus();
        } else {
          container.focus();
        }
      };
      focusCanvas();
      focusTimer = setTimeout(focusCanvas, 50);
    };
    init();
    return () => {
      mounted = false;
      if (focusTimer) clearTimeout(focusTimer);
      const container = containerRef.current;
      const game = (window as any).__phaserGame as Phaser.Game | undefined;
      if (game) {
        game.scene.pause("GameScene");
        game.input.keyboard.enabled = false;
        const canvas = game.canvas as HTMLCanvasElement | undefined;
        if (container && canvas && container.contains(canvas)) {
          container.removeChild(canvas);
        }
      }
      if (container) {
        container.innerHTML = "";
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
