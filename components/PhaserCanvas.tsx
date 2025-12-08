import { useEffect, useRef } from "react";
import { createPhaserGame } from "../game/phaser-config";

export default function PhaserCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let game: Phaser.Game | null = null;
    let focusTimer: NodeJS.Timeout | null = null;
    const init = async () => {
      if (!containerRef.current) return;
      // Always clean up any lingering instance and canvases before creating a fresh one
      const existing = (window as any).__phaserGame as Phaser.Game | undefined;
      existing?.destroy(true);
      (window as any).__phaserGame = undefined;

      containerRef.current.innerHTML = "";
      game = await createPhaserGame(containerRef.current);
      (window as any).__phaserGame = game;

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
      game?.destroy(true);
      if ((window as any).__phaserGame === game) {
        delete (window as any).__phaserGame;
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
