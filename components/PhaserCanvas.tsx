import { useEffect, useRef } from "react";
import { createPhaserGame } from "../game/phaser-config";

export default function PhaserCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let game: Phaser.Game | null = null;
    const init = async () => {
      if (!containerRef.current) return;
      // Clean up any lingering game (dev/hmr or prior mount)
      const existing = (window as any).__phaserGame as Phaser.Game | undefined;
      existing?.destroy(true);
      game = await createPhaserGame(containerRef.current);
      (window as any).__phaserGame = game;
      containerRef.current.focus();
    };
    init();
    return () => {
      game?.destroy(true);
      if ((window as any).__phaserGame === game) {
        delete (window as any).__phaserGame;
      }
    };
  }, []);

  return <div ref={containerRef} tabIndex={0} className="w-full h-[70vh] outline-none" />;
}
