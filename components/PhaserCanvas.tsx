import { useEffect, useRef } from "react";
import { createPhaserGame } from "../game/phaser-config";

export default function PhaserCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let game: Phaser.Game | null = null;
    const init = async () => {
      if (!containerRef.current) return;
      game = await createPhaserGame(containerRef.current);
    };
    init();
    return () => {
      game?.destroy(true);
    };
  }, []);

  return <div ref={containerRef} className="w-full h-[70vh]" />;
}
