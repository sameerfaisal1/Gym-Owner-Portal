/**
 * Single member: profile, edit form, payment history, and record-fee action.
 */
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { memberService } from "../../services/memberService.js";
import { paymentService } from "../../services/paymentService.js";
import { useAuth } from "../../hooks/useAuth.js";
import MemberDetails from "../../components/members/MemberDetails.jsx";
import MemberForm from "../../components/members/MemberForm.jsx";
import PaymentTable from "../../components/payments/PaymentTable.jsx";
import PaymentModal from "../../components/payments/PaymentModal.jsx";
import Button from "../../components/ui/Button.jsx";
import { currentMonth } from "../../utils/formatDate.js";

export default function Member() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { settings } = useAuth();
  const [member, setMember] = useState(null);
  const [editing, setEditing] = useState(params.get("edit") === "1");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [payOpen, setPayOpen] = useState(false);

  async function load() {
    try {
      const { data } = await memberService.get(id);
      setMember(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function saveMember() {
    setSaving(true);
    setError("");
    try {
      const { data } = await memberService.update(id, member);
      setMember({ ...member, ...data });
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function savePayment(values) {
    setSaving(true);
    try {
      await paymentService.create({ ...values, memberId: Number(id) });
      setPayOpen(false);
      await load();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deletePayment(payment) {
    if (!window.confirm("Delete this payment record?")) return;
    await paymentService.remove(payment.id);
    load();
  }

  async function deleteMember() {
    if (!window.confirm(`Delete ${member.fullName}?`)) return;
    await memberService.remove(id);
    navigate("/members");
  }

  if (error && !member) return <p className="text-red-400">{error}</p>;
  if (!member) return <p className="text-zinc-500">Loading member…</p>;

  const paidThisMonth = member.payments?.some(
    (p) => p.paymentMonth === currentMonth() && p.status === "paid"
  );

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <Link to="/members" className="text-sm text-zinc-400 hover:text-white">
          ← All members
        </Link>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <Button variant="subtle" onClick={() => setPayOpen(true)} className="col-span-2 sm:col-span-1">
            Record payment
          </Button>
          <Button variant="ghost" onClick={() => setEditing((v) => !v)}>
            {editing ? "Cancel edit" : "Edit member"}
          </Button>
          <Button variant="danger" onClick={deleteMember}>
            Delete
          </Button>
        </div>
      </div>

      {error && <p className="text-red-400">{error}</p>}

      <div
        className={`rounded-2xl border px-4 py-3 text-sm ${
          paidThisMonth
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
            : "border-red-500/30 bg-red-500/10 text-red-300"
        }`}
      >
        {paidThisMonth
          ? "This month’s fee is paid. Member is green."
          : "Month ended / fee not confirmed. Member stays red until you collect and confirm."}
      </div>

      {editing ? (
        <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-6">
          <MemberForm
            values={member}
            onChange={setMember}
            onSubmit={saveMember}
            submitting={saving}
            submitLabel="Save changes"
          />
        </div>
      ) : (
        <MemberDetails member={member} currency={settings?.currency} />
      )}

      <div>
        <h3 className="mb-3 font-display text-2xl text-white sm:text-3xl">Payment history</h3>
        <PaymentTable
          payments={member.payments || []}
          loading={false}
          currency={settings?.currency}
          showMember={false}
          onDelete={deletePayment}
        />
      </div>

      <PaymentModal
        open={payOpen}
        onClose={() => setPayOpen(false)}
        onSubmit={savePayment}
        members={[member]}
        initial={{ memberId: member.id, amount: member.monthlyFee }}
        submitting={saving}
        currency={settings?.currency}
      />
    </div>
  );
}
