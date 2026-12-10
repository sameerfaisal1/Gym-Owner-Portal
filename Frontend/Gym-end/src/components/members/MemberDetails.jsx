/** Read-only member profile card shown on the detail page. */
import Badge from "../ui/Badge.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { formatDate } from "../../utils/formatDate.js";
import {
  membershipLabel,
  statusLabel,
  statusTone,
  feeStatusLabel,
  feeStatusTone,
} from "../../utils/memberStatus.js";

function Row({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-white/5 py-2.5 text-sm sm:flex-row sm:justify-between sm:gap-4">
      <span className="shrink-0 text-zinc-500">{label}</span>
      <span className="break-words text-zinc-100 sm:text-right">{value || "—"}</span>
    </div>
  );
}

export default function MemberDetails({ member, currency = "PKR" }) {
  if (!member) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="break-words font-display text-3xl text-white sm:text-4xl">{member.fullName}</h2>
          <p className="text-sm text-zinc-400">{member.phone}</p>
        </div>
        <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
          <Badge tone={statusTone(member.status)}>{statusLabel(member.status)}</Badge>
          {member.status !== "inactive" && (
            <Badge tone={feeStatusTone(member.feeStatus)}>
              {feeStatusLabel(member.feeStatus)} this month
            </Badge>
          )}
        </div>
      </div>
      <Row label="Email" value={member.email} />
      <Row label="Gender" value={member.gender} />
      <Row label="Date of birth" value={formatDate(member.dateOfBirth)} />
      <Row label="Join date" value={formatDate(member.joinDate)} />
      <Row label="Membership" value={membershipLabel(member.membershipType)} />
      <Row label="Monthly fee" value={formatCurrency(member.monthlyFee, currency)} />
      <Row label="Address" value={member.address} />
      <Row label="Emergency contact" value={member.emergencyContact} />
      {member.notes && <Row label="Notes" value={member.notes} />}
    </div>
  );
}
