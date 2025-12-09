import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatusBar from "../components/StatusBar";
import { GameState } from "../lib/models";
import { loadGameState } from "../lib/state";
import GalaxyMap from "../components/GalaxyMap";

const GameCanvas = dynamic(() => import("../components/PhaserCanvas"), { ssr: false });

export default function GamePage() {
  const [state, setState] = useState<GameState | null>(null);

  useEffect(() => {
    loadGameState().then(setState);
    const handler = (e: Event) => {
      const custom = e as CustomEvent<GameState>;
      if (custom.detail) {
        setState(custom.detail);
      } else {
        loadGameState().then(setState);
      }
    };
    window.addEventListener("galaxy-state-updated", handler as EventListener);
    return () => {
      window.removeEventListener("galaxy-state-updated", handler as EventListener);
    };
  }, []);

  return (
    <Layout title="Space">
      <div className="space-y-4">
        <div className="panel p-3 text-sm text-slate-300">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div>
              <div className="text-lg font-semibold text-neon">Space Flight</div>
              <div>Discover systems, mine resources, and warp home.</div>
            </div>
            <div className="text-xs text-slate-400">
              Controls: WASD/Arrows to move, E to mine, Shift to warp home
            </div>
          </div>
        </div>
        <div className="panel p-2 relative overflow-hidden">
          <GameCanvas />
          {state && (
            <div className="absolute right-3 bottom-3 w-52 pointer-events-none">
              <GalaxyMap
                systems={state.galaxy}
                shipPosition={state.player.ship.position}
                heightClass="h-32"
                title="Mini Map"
              />
            </div>
          )}
        </div>
        {state && <StatusBar ship={state.player.ship} />}
      </div>
    </Layout>
  );
}
