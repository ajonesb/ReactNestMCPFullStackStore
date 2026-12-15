import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <header className="px-4 py-3 flex items-center justify-between bg-slate-950 text-white border-b border-blue-500/30">
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="px-2 py-0.5 text-xs font-semibold rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
            ADMIN
          </span>
          <span>IT Book Store Admin</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link
            to="/"
            activeProps={{ className: "text-blue-400" }}
            inactiveProps={{ className: "text-gray-300 hover:text-white" }}
          >
            Inventory
          </Link>
          <Link
            to="/orders"
            activeProps={{ className: "text-blue-400" }}
            inactiveProps={{ className: "text-gray-300 hover:text-white" }}
          >
            Orders
          </Link>
        </nav>
      </div>

      <a
        href="http://localhost:3000"
        target="_blank"
        rel="noreferrer"
        className="text-sm text-gray-400 hover:text-emerald-400 transition-colors"
      >
        View Storefront ↗
      </a>
    </header>
  );
}
