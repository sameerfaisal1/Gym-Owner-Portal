/** Compact member summary used on lists and the dashboard. */
import { Link } from "react-router-dom";
import Badge from "../ui/Badge.jsx";
import {
  membershipLabel,
  feeStatusLabel,
  feeStatusTone,
  memberCardClass,
} from "../../utils/memberStatus.js";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function MemberCard({ member, currency = "PKR", onCollect }) {
  return (
    <div className={`rounded-2xl border bg-[#121216] p-5 transition ${memberCardClass(member)}`}>
      <Link to={`/members/${member.id}`} className="block">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">{member.fullName}</h3>
            <p className="text-sm text-zinc-400">{member.phone}</p>
          </div>
          <Badge tone={feeStatusTone(member.feeStatus)}>
            {member.status === "inactive" ? "Inactive" : feeStatusLabel(member.feeStatus)}
          </Badge>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <Badge tone="ember">{membershipLabel(member.membershipType)}</Badge>
          <span className="text-zinc-300">{formatCurrency(member.monthlyFee, currency)}/mo</span>
        </div>
      </Link>
      {member.status === "active" && member.feeStatus !== "paid" && onCollect && (
        <button
          type="button"
          className="mt-4 w-full rounded-lg bg-orange-500/15 px-3 py-2 text-xs font-semibold text-orange-300 hover:bg-orange-500/25"
          onClick={() => onCollect(member)}
        >
          Collect fee
        </button>
      )}
    </div>
  );
}
