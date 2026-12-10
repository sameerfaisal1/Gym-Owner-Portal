/** Latest members added to the gym. */
import { Link } from "react-router-dom";
import Badge from "../ui/Badge.jsx";
import { membershipLabel, feeStatusLabel, feeStatusTone } from "../../utils/memberStatus.js";
import { formatDate } from "../../utils/formatDate.js";

export default function RecentMembers({ members = [] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-display text-xl text-white sm:text-2xl">Recent members</h3>
        <Link to="/members" className="shrink-0 text-sm text-orange-400 hover:text-orange-300">
          View all
        </Link>
      </div>
      <ul className="divide-y divide-white/5">
        {members.length === 0 && (
          <li className="py-8 text-center text-sm text-zinc-500">No members yet</li>
        )}
        {members.map((m) => (
          <li key={m.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <div className="min-w-0">
              <Link to={`/members/${m.id}`} className="font-medium text-white hover:text-orange-400">
                {m.fullName}
              </Link>
              <p className="text-xs text-zinc-500">Joined {formatDate(m.joinDate)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="ember">{membershipLabel(m.membershipType)}</Badge>
              {m.status !== "inactive" && (
                <Badge tone={feeStatusTone(m.feeStatus)}>{feeStatusLabel(m.feeStatus)}</Badge>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
