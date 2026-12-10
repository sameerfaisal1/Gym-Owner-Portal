/** Simple reports view: paid vs unpaid and membership mix. */
import { useEffect, useState } from "react";
import { paymentService } from "../../services/paymentService.js";
import { memberService } from "../../services/memberService.js";
import { dashboardService } from "../../services/dashboardService.js";
import { useAuth } from "../../hooks/useAuth.js";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { currentMonth, monthLabel } from "../../utils/formatDate.js";
import Input from "../../components/ui/Input.jsx";

export default function Reports() {
  const { settings } = useAuth();
  const currency = settings?.currency || "PKR";
  const [month, setMonth] = useState(currentMonth());
  const [status, setStatus] = useState(null);
  const [members, setMembers] = useState([]);
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    Promise.all([
      paymentService.monthStatus(month),
      memberService.list(),
      dashboardService.overview(month),
    ]).then(([s, m, d]) => {
      setStatus(s.data);
      setMembers(m.data);
      setOverview(d.data);
    });
  }, [month]);

  const byPlan = members.reduce((acc, m) => {
    acc[m.membershipType] = (acc[m.membershipType] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6 animate-fade-up">
      <Input label="Report month" type="month" value={month} onChange={(e) => setMonth(e.target.value)} />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-5">
          <p className="text-xs uppercase text-zinc-500">Revenue · {monthLabel(month)}</p>
          <p className="mt-2 break-words font-display text-3xl text-orange-400 sm:text-4xl">
            {formatCurrency(overview?.stats.monthRevenue || 0, currency)}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-5">
          <p className="text-xs uppercase text-zinc-500">Paid members</p>
          <p className="mt-2 font-display text-3xl text-emerald-400 sm:text-4xl">{status?.paid.length || 0}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-5">
          <p className="text-xs uppercase text-zinc-500">Unpaid members</p>
          <p className="mt-2 font-display text-3xl text-red-400 sm:text-4xl">{status?.unpaid.length || 0}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-5">
        <h3 className="mb-4 font-display text-xl text-white sm:text-2xl">Membership mix</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {["basic", "standard", "premium"].map((plan) => (
            <div key={plan} className="rounded-xl bg-black/30 p-4">
              <p className="text-xs uppercase tracking-wider text-zinc-500">{plan}</p>
              <p className="font-display text-4xl text-white">{byPlan[plan] || 0}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
