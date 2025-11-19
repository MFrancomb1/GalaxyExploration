import { Ship } from "../lib/models";

interface Props {
  ship: Ship;
}

function getCargoTotals(ship: Ship) {
  return ship.cargo.reduce(
    (acc, item) => {
      acc[item.resource] = (acc[item.resource] || 0) + item.amount;
      return acc;
    },
    {} as Record<string, number>
  );
}

export default function StatusBar({ ship }: Props) {
  const totals = getCargoTotals(ship);
  const cargoUsed = ship.cargo.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="panel p-3 flex flex-wrap gap-4 text-sm">
      <div>
        <div className="text-xs text-slate-400">Hull</div>
        <div className="font-semibold">{ship.hull}%</div>
      </div>
      <div>
        <div className="text-xs text-slate-400">Fuel</div>
        <div className="font-semibold">{ship.fuel.toFixed(0)}</div>
      </div>
      <div>
        <div className="text-xs text-slate-400">Cargo</div>
        <div className="font-semibold">
          {cargoUsed}/{ship.cargoCapacity}
        </div>
      </div>
      <div className="flex gap-2 items-end">
        {["Iron", "Titanium", "Fuel"].map((r) => (
          <span key={r} className="text-xs text-slate-300">
            {r}: <span className="text-neon font-semibold">{totals[r] || 0}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
