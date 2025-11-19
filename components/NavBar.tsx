import Link from "next/link";

export default function NavBar() {
  return (
    <header className="bg-slate-950/80 border-b border-neon/30 shadow-glow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-neon">
          Galaxy Prototype
        </Link>
        <nav className="flex gap-4 text-sm">
          <Link href="/game" className="hover:text-neon transition-colors">
            Enter Space
          </Link>
          <Link href="/base" className="hover:text-neon transition-colors">
            Base
          </Link>
          <Link href="/" className="hover:text-neon transition-colors">
            Menu
          </Link>
        </nav>
      </div>
    </header>
  );
}
