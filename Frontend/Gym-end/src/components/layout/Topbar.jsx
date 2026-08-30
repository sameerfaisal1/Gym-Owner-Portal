/** Top bar with page title, owner name, and logout. Hamburger opens the sidebar on small screens. */
import { LogOut, Menu } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";
import Button from "../ui/Button.jsx";

export default function Topbar({ title, subtitle, onMenuClick }) {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#121216]/80 px-4 py-3 backdrop-blur sm:gap-4 sm:px-6 sm:py-4">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Open menu"
          onClick={onMenuClick}
          className="shrink-0 rounded-xl p-2 text-zinc-300 hover:bg-white/5 hover:text-white lg:hidden"
        >
          <Menu size={22} />
        </button>
        <div className="min-w-0">
          <h1 className="truncate font-display text-2xl text-white sm:text-3xl lg:text-4xl">{title}</h1>
          {subtitle && (
            <p className="mt-0.5 hidden truncate text-sm text-zinc-400 sm:block">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden text-right sm:block">
          <p className="max-w-[10rem] truncate text-sm font-medium text-white lg:max-w-none">
            {user?.name}
          </p>
          <p className="hidden max-w-[12rem] truncate text-xs text-zinc-500 md:block">
            {user?.email}
          </p>
        </div>
        <Button variant="ghost" onClick={logout} className="px-2.5 sm:px-4">
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}
