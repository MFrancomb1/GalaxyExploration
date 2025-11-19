import { StarSystem, Vector2 } from "../lib/models";

interface Props {
  systems: StarSystem[];
  shipPosition?: Vector2;
}

export default function GalaxyMap({ systems, shipPosition }: Props) {
  const scale = 0.2;
  return (
    <div className="panel p-3">
      <div className="text-sm font-semibold mb-2 text-neon">Galaxy Map</div>
      <div className="relative w-full h-64 bg-slate-950/70 border border-neon/30 overflow-hidden">
        {systems.map((s) => (
          <div
            key={s.id}
            className={`absolute rounded-full ${
              s.discovered ? "bg-neon/70" : "bg-slate-600/70"
            }`}
            style={{
              width: 12,
              height: 12,
              left: s.x * scale,
              top: s.y * scale,
              transform: "translate(-50%, -50%)",
              boxShadow: s.discovered ? "0 0 8px rgba(25,211,197,0.8)" : undefined
            }}
            title={s.name}
          />
        ))}
        {shipPosition && (
          <div
            className="absolute w-3 h-3 bg-orange-400 rounded-full"
            style={{
              left: shipPosition.x * scale,
              top: shipPosition.y * scale,
              transform: "translate(-50%, -50%)"
            }}
            title="Ship"
          />
        )}
      </div>
    </div>
  );
}
