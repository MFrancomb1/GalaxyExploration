import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import StatusBar from "../components/StatusBar";
import UpgradeList from "../components/UpgradeList";
import GalaxyMap from "../components/GalaxyMap";
import Link from "next/link";
import { GameState, CargoItem, ResourceType, UpgradeModule } from "../lib/models";
import { loadGameState, saveGameState } from "../lib/state";
import { consumeResources } from "../lib/galaxy";

const RESOURCE_TYPES: ResourceType[] = ["Iron", "Titanium", "Fuel"];

export default function BasePage() {
  const [state, setState] = useState<GameState | null>(null);
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    loadGameState().then((s) => {
      const copy = { ...s, player: { ...s.player, ship: { ...s.player.ship } } };
      copy.player.ship.fuel = Math.max(copy.player.ship.fuel, 100);
      saveGameState(copy).then(setState);
    });
  }, []);

  const cargoTotals = useMemo(() => getTotals(state?.player.ship.cargo || []), [state]);

  const handleInstall = (upgrade: UpgradeModule) => {
    if (!state) return;
    const current = { ...state, player: { ...state.player, ship: { ...state.player.ship } } };
    const already = current.player.ship.installedModules || [];
    if (already.includes(upgrade.type)) {
      setMessage("Module already installed.");
      return;
    }

    // Check resources and deduct
    const canAfford = consumeResources(current, upgrade.cost);
    if (!canAfford) {
      setMessage("Not enough resources.");
      return;
    }

    current.player.ship.installedModules = [...already, upgrade.type];
    if (upgrade.effect.cargoBonus) {
      current.player.ship.cargoCapacity += upgrade.effect.cargoBonus;
    }
    if (upgrade.effect.speedBonus) {
      current.player.ship.speed += upgrade.effect.speedBonus;
    }
    if (upgrade.effect.radarBonus) {
      current.player.ship.radarRange += upgrade.effect.radarBonus;
    }

    saveGameState(current).then((saved) => {
      setState(saved);
      setMessage("Upgrade installed!");
    });
  };

  const handleRefuel = () => {
    if (!state) return;
    const updated = { ...state, player: { ...state.player, ship: { ...state.player.ship, fuel: 100 } } };
    saveGameState(updated).then(setState);
    setMessage("Refueled at base.");
  };

  if (!state) {
    return (
      <Layout title="Base">
        <div className="panel p-6">Loading base...</div>
      </Layout>
    );
  }

  return (
    <Layout title="Base">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="panel p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-neon">Docked at {state.player.base.name}</h2>
              <div className="flex gap-2">
                <button
                  onClick={handleRefuel}
                  className="px-3 py-1 rounded border border-neon/50 text-neon hover:bg-neon/20 transition"
                >
                  Refuel
                </button>
                <Link
                  href="/game"
                  className="px-3 py-1 rounded border border-slate-700 text-slate-200 hover:bg-slate-800 transition"
                >
                  Launch
                </Link>
              </div>
            </div>
            <StatusBar ship={state.player.ship} />
            <div className="text-sm text-slate-300">
              <div className="font-semibold text-neon mb-1">Cargo Inventory</div>
              <div className="flex gap-3 flex-wrap">
                {RESOURCE_TYPES.map((r) => (
                  <span key={r} className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs">
                    {r}: {cargoTotals[r] || 0}
                  </span>
                ))}
              </div>
              <div className="text-xs text-slate-500 mt-2">Fuel is topped up automatically while docked.</div>
            </div>
            {message && <div className="text-sm text-neon">{message}</div>}
          </div>
          <UpgradeList state={state} onInstall={handleInstall} />
        </div>
        <div className="space-y-4">
          <GalaxyMap systems={state.galaxy} shipPosition={state.player.ship.position} />
          <div className="panel p-3 text-sm text-slate-300">
            <div className="font-semibold text-neon mb-1">Discovered Systems</div>
            <ul className="space-y-1">
              {state.galaxy
                .filter((s) => s.discovered)
                .map((s) => (
                  <li key={s.id}>{s.name}</li>
                ))}
            </ul>
            <div className="text-xs text-slate-500 mt-2">
              Collect resources in space, then return to install upgrades here.
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function getTotals(cargo: CargoItem[]) {
  return cargo.reduce((acc, item) => {
    acc[item.resource] = (acc[item.resource] || 0) + item.amount;
    return acc;
  }, {} as Record<ResourceType, number>);
}
