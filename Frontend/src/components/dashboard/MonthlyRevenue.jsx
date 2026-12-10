/** Last 12 months of collected fee revenue, shown as a table on the dashboard. */
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function MonthlyRevenue({
  rows = [],
  currency = "PKR",
  currentMonth,
}) {
  const total = rows.reduce((sum, row) => sum + Number(row.revenue || 0), 0);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
        <div>
          <h3 className="font-display text-xl text-white sm:text-2xl">Monthly revenue</h3>
          <p className="text-xs text-zinc-500">Last 12 months of confirmed fees</p>
        </div>
        <p className="text-sm text-zinc-400">
          Total{" "}
          <span className="font-semibold text-orange-400">{formatCurrency(total, currency)}</span>
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="pb-2 font-medium">Month</th>
              <th className="pb-2 font-medium">Paid members</th>
              <th className="pb-2 text-right font-medium">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {[...rows].reverse().map((row) => {
              const isCurrent = row.month === currentMonth;
              return (
                <tr
                  key={row.month}
                  className={`border-t border-white/5 ${isCurrent ? "bg-orange-500/10" : ""}`}
                >
                  <td className="py-2.5 text-zinc-200">
                    {row.label}
                    {isCurrent && (
                      <span className="ml-2 text-[10px] uppercase tracking-wider text-orange-400">
                        current
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 text-zinc-400">{row.paidCount}</td>
                  <td className="py-2.5 text-right font-medium text-white">
                    {formatCurrency(row.revenue, currency)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
