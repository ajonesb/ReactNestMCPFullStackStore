import { Link } from "@tanstack/react-router";

import TanchatHeader from "../integrations/tanchat/header-user";

export default function Header() {
  return (
    <header className="px-6 py-3 flex items-center justify-between bg-zinc-950 text-zinc-100 border-b border-zinc-800/80">
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="px-2 py-0.5 text-xs font-semibold rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            STORE
          </span>
          <span>IT Book Store</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link
            to="/"
            activeProps={{ className: "text-emerald-400" }}
            inactiveProps={{ className: "text-gray-300 hover:text-white" }}
          >
            Catalog
          </Link>
          <Link
            to="/chat"
            activeProps={{ className: "text-emerald-400" }}
            inactiveProps={{ className: "text-gray-300 hover:text-white" }}
          >
            Full-Page Chat
          </Link>
          <a
            href="http://localhost:3001"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-blue-400 transition-colors"
          >
            Admin Portal ↗
          </a>
        </nav>
      </div>

      <div>
        <TanchatHeader />
      </div>
    </header>
  );
}
