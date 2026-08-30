/** Active members who have not paid the current month's fee. */
import { Link } from "react-router-dom";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function DuePayments({ members = [], currency = "PKR", onCollect }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-display text-xl text-white sm:text-2xl">Unpaid this month</h3>
        <Link to="/payments" className="shrink-0 text-sm text-orange-400 hover:text-orange-300">
          Manage fees
        </Link>
      </div>
      <ul className="divide-y divide-white/5">
        {members.length === 0 && (
          <li className="py-8 text-center text-sm text-zinc-500">Everyone is paid up</li>
        )}
        {members.map((m) => (
          <li key={m.id} className="flex items-center justify-between gap-3 rounded-lg bg-red-500/10 px-2 py-3">
            <div className="min-w-0">
              <Link to={`/members/${m.id}`} className="font-medium text-white hover:text-orange-400">
                {m.fullName}
              </Link>
              <p className="text-xs text-zinc-500">{formatCurrency(m.monthlyFee, currency)}</p>
            </div>
            <button
              type="button"
              onClick={() => onCollect?.(m)}
              className="shrink-0 rounded-lg bg-orange-500/15 px-3 py-1.5 text-xs font-semibold text-orange-300 hover:bg-orange-500/25"
            >
              Collect
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
