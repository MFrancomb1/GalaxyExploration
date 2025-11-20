import Link from "next/link";
import Layout from "../components/Layout";

export default function HomePage() {
  return (
    <Layout title="Main Menu">
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="panel p-6 space-y-4">
          <h1 className="text-2xl font-bold text-neon">Galaxy Prototype</h1>
          <p className="text-slate-300 text-sm">
            Explore a tiny persistent galaxy, collect resources, and improve your ship. This prototype focuses on the
            core loop: discovery, mining, warping home, and upgrading.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/game"
              className="px-4 py-2 rounded border border-neon/60 text-neon hover:bg-neon/20 transition"
            >
              Enter Space
            </Link>
            <Link
              href="/base"
              className="px-4 py-2 rounded border border-neon/60 text-neon hover:bg-neon/20 transition"
            >
              Go to Base
            </Link>
            <Link
              href="/game"
              className="px-4 py-2 rounded border border-slate-700 text-slate-200 hover:bg-slate-800 transition"
            >
              Continue
            </Link>
          </div>
        </div>
        <div className="panel p-6 space-y-3">
          <h2 className="text-lg font-semibold text-neon">Controls</h2>
          <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
            <li>WASD / Arrow Keys: Move the ship</li>
            <li>E: Mine when near a planet or asteroid</li>
            <li>Shift: Warp back to base (with cooldown)</li>
          </ul>
          <p className="text-xs text-slate-400">
            Progress persists via a small in-memory API plus localStorage cache. Use the Base to refuel and install
            upgrades.
          </p>
        </div>
      </div>
    </Layout>
  );
}
