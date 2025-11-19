import { UpgradeModule, GameState, Ship } from "../lib/models";
import { availableUpgrades } from "../lib/upgrades";

interface Props {
  state: GameState;
  onInstall: (upgrade: UpgradeModule) => void;
}

function resourceText(upgrade: UpgradeModule): string {
  return upgrade.cost.map((c) => `${c.amount} ${c.resource}`).join(", ");
}

function isInstalled(ship: Ship, upgrade: UpgradeModule) {
  return (ship.installedModules || []).includes(upgrade.type);
}

export default function UpgradeList({ state, onInstall }: Props) {
  return (
    <div className="panel p-4 space-y-3">
      <h3 className="text-lg font-semibold text-neon">Upgrades</h3>
      {availableUpgrades.map((u) => (
        <div key={u.id} className="border border-neon/20 rounded-md p-3 bg-slate-900/60">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{u.type} Module</div>
              <div className="text-xs text-slate-400">Cost: {resourceText(u)}</div>
              <div className="text-xs text-slate-400">
                Effect: {u.effect.cargoBonus ? `+${u.effect.cargoBonus} cargo ` : ""}
                {u.effect.speedBonus ? `+${u.effect.speedBonus} speed ` : ""}
                {u.effect.radarBonus ? `+${u.effect.radarBonus} radar` : ""}
              </div>
            </div>
            <button
              className="px-3 py-1 rounded border border-neon/50 text-neon hover:bg-neon/20 transition disabled:opacity-50"
              onClick={() => onInstall(u)}
              disabled={isInstalled(state.player.ship, u)}
            >
              {isInstalled(state.player.ship, u) ? "Installed" : "Install"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
