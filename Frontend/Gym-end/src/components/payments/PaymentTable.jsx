/** Payment history table. */
import Table from "../ui/Table.jsx";
import PaymentStatus from "./PaymentStatus.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { formatDate, monthLabel } from "../../utils/formatDate.js";
import { paymentMethodLabel } from "../../utils/memberStatus.js";

export default function PaymentTable({
  payments,
  loading,
  currency = "PKR",
  onEdit,
  onDelete,
  showMember = true,
}) {
  const columns = [
    ...(showMember ? ["Member"] : []),
    "Month",
    "Amount",
    { label: "Date", className: "hidden md:table-cell" },
    { label: "Method", className: "hidden lg:table-cell" },
    "Status",
    "",
  ];

  return (
    <>
      <div className="space-y-3 md:hidden">
        {loading && <p className="py-8 text-center text-sm text-zinc-500">Loading…</p>}
        {!loading && payments.length === 0 && (
          <p className="rounded-2xl border border-white/10 bg-[#121216] py-10 text-center text-sm text-zinc-500">
            No payments recorded.
          </p>
        )}
        {!loading &&
          payments.map((p) => (
            <div key={p.id} className="rounded-2xl border border-white/10 bg-[#121216] p-4">
              {showMember && (
                <p className="font-medium text-white">{p.fullName}</p>
              )}
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-zinc-300">{monthLabel(p.paymentMonth)}</span>
                <span className="font-medium text-white">{formatCurrency(p.amount, currency)}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <PaymentStatus status={p.status} />
                <p className="text-xs text-zinc-500">
                  {formatDate(p.paymentDate)} · {paymentMethodLabel(p.method)}
                </p>
              </div>
              {(onEdit || onDelete) && (
                <div className="mt-3 flex gap-3">
                  {onEdit && (
                    <button
                      type="button"
                      className="text-xs font-medium text-orange-400"
                      onClick={() => onEdit(p)}
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      type="button"
                      className="text-xs font-medium text-red-400"
                      onClick={() => onDelete(p)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
      </div>
      <div className="hidden md:block">
        <Table columns={columns} loading={loading} empty="No payments recorded.">
          {!loading &&
            payments.map((p) => (
              <tr key={p.id} className="border-t border-white/5 hover:bg-white/[0.03]">
                {showMember && (
                  <td className="px-4 py-3">
                    <p className="font-medium text-white">{p.fullName}</p>
                    <p className="text-xs text-zinc-500">{p.phone}</p>
                  </td>
                )}
                <td className="px-4 py-3 text-zinc-300">{monthLabel(p.paymentMonth)}</td>
                <td className="px-4 py-3 text-zinc-100">{formatCurrency(p.amount, currency)}</td>
                <td className="hidden px-4 py-3 text-zinc-400 md:table-cell">{formatDate(p.paymentDate)}</td>
                <td className="hidden px-4 py-3 text-zinc-300 lg:table-cell">
                  {paymentMethodLabel(p.method)}
                </td>
                <td className="px-4 py-3">
                  <PaymentStatus status={p.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  {onEdit && (
                    <button
                      type="button"
                      className="mr-2 text-xs font-medium text-orange-400 hover:text-orange-300"
                      onClick={() => onEdit(p)}
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      type="button"
                      className="text-xs font-medium text-red-400 hover:text-red-300"
                      onClick={() => onDelete(p)}
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
        </Table>
      </div>
    </>
  );
}
