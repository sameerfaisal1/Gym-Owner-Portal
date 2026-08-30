/**
 * Left navigation for the admin app.
 * Desktop: persistent column. Mobile: slide-in drawer over a backdrop.
 */
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Wallet,
  BarChart3,
  Settings,
  Dumbbell,
  X,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/members", label: "Members", icon: Users },
  { to: "/payments", label: "Payments", icon: Wallet },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  const { settings } = useAuth();

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-full w-[min(18rem,85vw)] flex-col border-r border-white/10 bg-[#0d0d11] px-4 py-6 pt-[max(1.5rem,env(safe-area-inset-top))] transition-transform duration-200 lg:static lg:z-auto lg:w-64 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-black">
            <Dumbbell size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-2xl leading-none text-white">
              {settings?.gymName?.split(" ").slice(0, 2).join(" ") || "Muscle Mania"}
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-orange-400">Admin</p>
          </div>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-orange-500 text-black shadow-[0_0_24px_rgba(249,115,22,0.25)]"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
