/**
 * Monthly fees board: paid this month, unpaid this month, and full payment records.
 */
import { useEffect, useState } from "react";
import { usePayments } from "../../hooks/usePayments.js";
import { useAuth } from "../../hooks/useAuth.js";
import { memberService } from "../../services/memberService.js";
import { paymentService } from "../../services/paymentService.js";
import { currentMonth, monthLabel } from "../../utils/formatDate.js";
import { formatCurrency } from "../../utils/formatCurrency.js";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import PaymentTable from "../../components/payments/PaymentTable.jsx";
import PaymentModal from "../../components/payments/PaymentModal.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { membershipLabel } from "../../utils/memberStatus.js";

const tabs = [
  { id: "unpaid", label: "Unpaid this month" },
  { id: "paid", label: "Paid this month" },
  { id: "all", label: "All records" },
];

export default function Payments() {
  const { settings } = useAuth();
  const currency = settings?.currency || "PKR";
  const [month, setMonth] = useState(currentMonth());
  const [tab, setTab] = useState("unpaid");
  const { payments, status, loading, error, reload } = usePayments(month);
  const [members, setMembers] = useState([]);
  const [modal, setModal] = useState({ open: false, initial: null });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    memberService.list({ status: "active" }).then(({ data }) => setMembers(data));
  }, []);

  async function save(values) {
    setSaving(true);
    try {
      if (values.id) {
        await paymentService.update(values.id, values);
      } else {
        await paymentService.create(values);
      }
      setModal({ open: false, initial: null });
      reload();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(payment) {
    if (!window.confirm("Delete this payment?")) return;
    await paymentService.remove(payment.id);
    reload();
  }

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <Input
          label="Month"
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="sm:w-56"
        />
        <Button onClick={() => setModal({ open: true, initial: null })} className="w-full sm:w-auto">
          Record payment
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 sm:p-5">
          <p className="text-xs uppercase tracking-wider text-emerald-400">Paid · {monthLabel(month)}</p>
          <p className="mt-1 font-display text-4xl text-white sm:text-5xl">{status.paid.length}</p>
        </div>
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-4 sm:p-5">
          <p className="text-xs uppercase tracking-wider text-red-400">Unpaid · {monthLabel(month)}</p>
          <p className="mt-1 font-display text-4xl text-white sm:text-5xl">{status.unpaid.length}</p>
        </div>
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap sm:px-4 sm:text-sm ${
              tab === t.id ? "bg-orange-500 text-black" : "bg-white/5 text-zinc-400"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error && <p className="text-red-400">{error}</p>}

      {tab === "all" && (
        <PaymentTable
          payments={payments}
          loading={loading}
          currency={currency}
          onEdit={(p) => setModal({ open: true, initial: p })}
          onDelete={remove}
        />
      )}

      {tab !== "all" && (
        <>
          <div className="space-y-3 md:hidden">
            {(tab === "paid" ? status.paid : status.unpaid).map((m) => (
              <div
                key={m.id}
                className={`rounded-2xl border p-4 ${
                  tab === "paid"
                    ? "border-emerald-500/30 bg-emerald-500/10"
                    : "border-red-500/30 bg-red-500/10"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-white">{m.fullName}</p>
                    <p className="text-xs text-zinc-500">{m.phone}</p>
                  </div>
                  <Badge tone="ember">{membershipLabel(m.membershipType)}</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-sm text-zinc-300">
                    {formatCurrency(m.amount || m.monthlyFee, currency)}
                  </span>
                  {tab === "unpaid" ? (
                    <button
                      type="button"
                      className="text-sm font-semibold text-orange-400"
                      onClick={() =>
                        setModal({
                          open: true,
                          initial: { ...m, memberId: m.id, amount: m.monthlyFee },
                        })
                      }
                    >
                      Collect fee
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-400">Paid</span>
                  )}
                </div>
              </div>
            ))}
            {!loading && (tab === "paid" ? status.paid : status.unpaid).length === 0 && (
              <p className="rounded-2xl border border-white/10 py-10 text-center text-sm text-zinc-500">
                No members in this list.
              </p>
            )}
          </div>
          <div className="hidden overflow-x-auto rounded-2xl border border-white/10 md:block">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#121216] text-xs uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="px-4 py-3">Member</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Fee</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {(tab === "paid" ? status.paid : status.unpaid).map((m) => (
                <tr
                  key={m.id}
                  className={
                    tab === "paid"
                      ? "border-t border-emerald-500/30 bg-emerald-500/10"
                      : "border-t border-red-500/30 bg-red-500/10"
                  }
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-white">{m.fullName}</p>
                    <p className="text-xs text-zinc-500">{m.phone}</p>
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone="ember">{membershipLabel(m.membershipType)}</Badge>
                  </td>
                  <td className="px-4 py-3 text-zinc-300">
                    {formatCurrency(m.amount || m.monthlyFee, currency)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {tab === "unpaid" && (
                      <button
                        type="button"
                        className="text-sm font-semibold text-orange-400"
                        onClick={() =>
                          setModal({
                            open: true,
                            initial: { ...m, memberId: m.id, amount: m.monthlyFee },
                          })
                        }
                      >
                        Collect fee
                      </button>
                    )}
                    {tab === "paid" && (
                      <span className="text-xs font-semibold text-emerald-400">Paid</span>
                    )}
                  </td>
                </tr>
              ))}
              {!loading && (tab === "paid" ? status.paid : status.unpaid).length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-zinc-500">
                    No members in this list.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          </div>
        </>
      )}

      <PaymentModal
        open={modal.open}
        onClose={() => setModal({ open: false, initial: null })}
        onSubmit={save}
        members={members}
        initial={modal.initial}
        submitting={saving}
        currency={currency}
      />
    </div>
  );
}
