/** Member list table with view / edit / delete and current-month fee status. */
import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";
import Table from "../ui/Table.jsx";
import Badge from "../ui/Badge.jsx";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { formatDate } from "../../utils/formatDate.js";
import {
  membershipLabel,
  statusLabel,
  statusTone,
  feeStatusLabel,
  feeStatusTone,
  memberRowClass,
} from "../../utils/memberStatus.js";

export default function MemberTable({
  members,
  loading,
  currency = "PKR",
  onDelete,
  onCollect,
}) {
  return (
    <Table
      columns={[
        "Member",
        { label: "Phone", className: "hidden lg:table-cell" },
        "Plan",
        { label: "Monthly fee", className: "hidden md:table-cell" },
        { label: "Joined", className: "hidden xl:table-cell" },
        "Fee",
        { label: "Status", className: "hidden md:table-cell" },
        "",
      ]}
      loading={loading}
      empty={members.length === 0 ? "No members match these filters." : null}
    >
      {!loading &&
        members.map((m) => (
          <tr key={m.id} className={memberRowClass(m)}>
            <td className="px-3 py-3 sm:px-4">
              <Link to={`/members/${m.id}`} className="font-medium text-white hover:text-orange-400">
                {m.fullName}
              </Link>
              <p className="text-xs text-zinc-500">{m.email || m.phone || "No email"}</p>
            </td>
            <td className="hidden px-4 py-3 text-zinc-300 lg:table-cell">{m.phone}</td>
            <td className="px-3 py-3 sm:px-4">
              <Badge tone="ember">{membershipLabel(m.membershipType)}</Badge>
            </td>
            <td className="hidden px-4 py-3 text-zinc-300 md:table-cell">
              {formatCurrency(m.monthlyFee, currency)}
            </td>
            <td className="hidden px-4 py-3 text-zinc-400 xl:table-cell">{formatDate(m.joinDate)}</td>
            <td className="px-3 py-3 sm:px-4">
              <Badge tone={feeStatusTone(m.feeStatus)}>{feeStatusLabel(m.feeStatus)}</Badge>
            </td>
            <td className="hidden px-4 py-3 md:table-cell">
              <Badge tone={statusTone(m.status)}>{statusLabel(m.status)}</Badge>
            </td>
            <td className="px-3 py-3 sm:px-4">
              <div className="flex justify-end gap-1">
                {m.status === "active" && m.feeStatus !== "paid" && onCollect && (
                  <button
                    type="button"
                    className="rounded-lg px-2 py-1 text-xs font-semibold text-orange-300 hover:bg-orange-500/15"
                    onClick={() => onCollect(m)}
                  >
                    Collect
                  </button>
                )}
                <Link
                  to={`/members/${m.id}`}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
                  title="View"
                >
                  <Eye size={16} />
                </Link>
                <Link
                  to={`/members/${m.id}?edit=1`}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
                  title="Edit"
                >
                  <Pencil size={16} />
                </Link>
                <button
                  type="button"
                  className="rounded-lg p-2 text-zinc-400 hover:bg-red-500/10 hover:text-red-400"
                  title="Delete"
                  onClick={() => onDelete(m)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </td>
          </tr>
        ))}
    </Table>
  );
}
