/** All members — search, filter, add, view, delete. Unpaid this month show in red. */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, LayoutGrid, List } from "lucide-react";
import { useMembers } from "../../hooks/useMembers.js";
import { useAuth } from "../../hooks/useAuth.js";
import { useMediaQuery } from "../../hooks/useMediaQuery.js";
import { memberService } from "../../services/memberService.js";
import { paymentService } from "../../services/paymentService.js";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";
import MemberTable from "../../components/members/MemberTable.jsx";
import MemberCard from "../../components/members/MemberCard.jsx";
import PaymentModal from "../../components/payments/PaymentModal.jsx";

export default function Members() {
  const { settings } = useAuth();
  const currency = settings?.currency || "PKR";
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [membershipType, setMembershipType] = useState("");
  const [feeStatus, setFeeStatus] = useState("");
  const [view, setView] = useState("table");
  const [collect, setCollect] = useState(null);
  const [saving, setSaving] = useState(false);
  const filters = useMemo(
    () => ({ search, status, membershipType, feeStatus }),
    [search, status, membershipType, feeStatus]
  );
  const { members, loading, error, reload } = useMembers(filters);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const showTable = isDesktop && view === "table";

  async function onDelete(member) {
    if (!window.confirm(`Delete ${member.fullName}? This also removes their payments.`)) return;
    try {
      await memberService.remove(member.id);
      reload();
    } catch (err) {
      alert(err.message);
    }
  }

  function onCollect(member) {
    setCollect({ ...member, memberId: member.id, amount: member.monthlyFee });
  }

  async function savePayment(values) {
    setSaving(true);
    try {
      await paymentService.create(values);
      setCollect(null);
      reload();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Input
            label="Search"
            placeholder="Name, phone, or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
          <Select
            label="Plan"
            value={membershipType}
            onChange={(e) => setMembershipType(e.target.value)}
          >
            <option value="">All plans</option>
            <option value="basic">Basic</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </Select>
          <Select label="This month fee" value={feeStatus} onChange={(e) => setFeeStatus(e.target.value)}>
            <option value="">All fees</option>
            <option value="unpaid">Unpaid (red)</option>
            <option value="paid">Paid (green)</option>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          {isDesktop && (
            <>
              <button
                type="button"
                onClick={() => setView("table")}
                className={`rounded-xl p-2 ${view === "table" ? "bg-orange-500 text-black" : "bg-white/5 text-zinc-400"}`}
                aria-label="Table view"
              >
                <List size={18} />
              </button>
              <button
                type="button"
                onClick={() => setView("grid")}
                className={`rounded-xl p-2 ${view === "grid" ? "bg-orange-500 text-black" : "bg-white/5 text-zinc-400"}`}
                aria-label="Grid view"
              >
                <LayoutGrid size={18} />
              </button>
            </>
          )}
          <Link to="/members/add" className="min-w-0 flex-1 sm:flex-none">
            <Button className="w-full">
              <Plus size={16} />
              Add member
            </Button>
          </Link>
        </div>
      </div>

      {error && <p className="text-red-400">{error}</p>}

      {showTable ? (
        <MemberTable
          members={members}
          loading={loading}
          currency={currency}
          onDelete={onDelete}
          onCollect={onCollect}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {members.map((m) => (
            <MemberCard
              key={m.id}
              member={m}
              currency={currency}
              onCollect={onCollect}
            />
          ))}
          {!loading && members.length === 0 && (
            <p className="col-span-full py-10 text-center text-zinc-500">No members found.</p>
          )}
        </div>
      )}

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
