/** KPI tile on the dashboard (members, paid, unpaid, revenue). */
export default function StatCard({ label, value, hint, icon: Icon, accent = "orange" }) {
  const accents = {
    orange: "from-orange-500/20 to-transparent text-orange-400",
    green: "from-emerald-500/20 to-transparent text-emerald-400",
    red: "from-red-500/20 to-transparent text-red-400",
    blue: "from-sky-500/20 to-transparent text-sky-400",
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121216] p-5">
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accents[accent]}`} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">{label}</p>
          <p className="mt-2 break-words font-display text-3xl text-white sm:text-4xl">{value}</p>
          {hint && <p className="mt-1 text-xs text-zinc-500">{hint}</p>}
        </div>
        {Icon && (
          <div className={`rounded-xl bg-black/30 p-2.5 ${accents[accent].split(" ").pop()}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
    </div>
  );
}
