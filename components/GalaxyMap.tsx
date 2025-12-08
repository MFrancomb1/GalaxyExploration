import { StarSystem, Vector2 } from "../lib/models";

interface Props {
  systems: StarSystem[];
  shipPosition?: Vector2;
  heightClass?: string;
  title?: string;
  className?: string;
}

export default function GalaxyMap({ systems, shipPosition, heightClass, title = "Galaxy Map", className }: Props) {
  const scale = 0.2;
  const containerHeight = heightClass || "h-64";
  return (
    <div className={`panel p-3 ${className ?? ""}`}>
      <div className="text-sm font-semibold mb-2 text-neon">{title}</div>
      <div className={`relative w-full ${containerHeight} bg-slate-950/70 border border-neon/30 overflow-hidden`}>
        {systems.map((s) => (
          <div
            key={s.id}
            className={`absolute rounded-full ${
              s.discovered ? "bg-neon/70" : "bg-slate-600/70"
            }`}
            style={{
              width: 10,
              height: 10,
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
            className="absolute w-2.5 h-2.5 bg-orange-400 rounded-full"
            style={{
              left: shipPosition.x * scale,
              top: shipPosition.y * scale,
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 6px rgba(251,146,60,0.8)"
            }}
            title="Ship"
          />
        )}
      </div>
    </div>
  );
}
