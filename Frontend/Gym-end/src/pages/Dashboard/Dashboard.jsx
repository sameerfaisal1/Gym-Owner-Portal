/**
 * Owner dashboard: KPIs, charts, recent members, and unpaid fees for the current month.
 */
import { useEffect, useState } from "react";
import { Users, UserCheck, Wallet, AlertCircle } from "lucide-react";
import { dashboardService } from "../../services/dashboardService.js";
import { memberService } from "../../services/memberService.js";
import { paymentService } from "../../services/paymentService.js";
import { useAuth } from "../../hooks/useAuth.js";
import StatCard from "../../components/dashboard/StatCard.jsx";
import MembersChart from "../../components/dashboard/MembersChart.jsx";
import RevenueChart from "../../components/dashboard/RevenueChart.jsx";
import RecentMembers from "../../components/dashboard/RecentMembers.jsx";
import DuePayments from "../../components/dashboard/DuePayments.jsx";
import MonthlyRevenue from "../../components/dashboard/MonthlyRevenue.jsx";
import PaymentModal from "../../components/payments/PaymentModal.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { monthLabel } from "../../utils/formatDate.js";

export default function Dashboard() {
  const { settings } = useAuth();
  const currency = settings?.currency || "PKR";
  const [data, setData] = useState(null);
  const [members, setMembers] = useState([]);
  const [error, setError] = useState("");
  const [collect, setCollect] = useState(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const [{ data: overview }, { data: list }] = await Promise.all([
        dashboardService.overview(),
        memberService.list({ status: "active" }),
      ]);
      setData(overview);
      setMembers(list);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function savePayment(values) {
    setSaving(true);
    try {
      await paymentService.create(values);
      setCollect(null);
      await load();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (error) return <p className="text-red-400">{error}</p>;
  if (!data) return <p className="text-zinc-500">Loading dashboard…</p>;

  const { stats, charts, recentMembers, duePayments, month, monthlyRevenue } = data;

  return (
    <div className="space-y-6 animate-fade-up">
      <p className="text-sm text-zinc-500">Showing {monthLabel(month)}</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total members"
          value={stats.totalMembers}
          hint={`${stats.activeMembers} active`}
          icon={Users}
          accent="blue"
        />
        <StatCard
          label="Paid this month"
          value={stats.paidThisMonth}
          hint="Active members settled"
          icon={UserCheck}
          accent="green"
        />
        <StatCard
          label="Unpaid this month"
          value={stats.unpaidThisMonth}
          hint="Still owing fees"
          icon={AlertCircle}
          accent="red"
        />
        <StatCard
          label="Month revenue"
          value={formatCurrency(stats.monthRevenue, currency)}
          hint={`Year so far ${formatCurrency(stats.yearRevenue, currency)}`}
          icon={Wallet}
          accent="orange"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <MembersChart data={charts} />
        <RevenueChart data={charts} currency={currency} />
      </div>

      <MonthlyRevenue rows={monthlyRevenue || charts} currency={currency} currentMonth={month} />

      <div className="grid gap-4 xl:grid-cols-2">
        <RecentMembers members={recentMembers} />
        <DuePayments
          members={duePayments}
          currency={currency}
          onCollect={(m) => setCollect({ ...m, memberId: m.id, amount: m.monthlyFee })}
        />
      </div>

      <PaymentModal
        open={Boolean(collect)}
        onClose={() => setCollect(null)}
        onSubmit={savePayment}
        members={members}
        initial={collect}
        submitting={saving}
        currency={currency}
      />
    </div>
  );
}
