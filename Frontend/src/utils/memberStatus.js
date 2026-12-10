/** Display labels and colors for membership type, member status, and payment status. */
export function membershipLabel(type) {
  return { basic: "Basic", standard: "Standard", premium: "Premium" }[type] || type;
}

export function statusLabel(status) {
  return {
    active: "Active",
    inactive: "Inactive",
    paid: "Paid",
    pending: "Pending",
    unpaid: "Unpaid",
  }[status] || status;
}

export function statusTone(status) {
  if (status === "active" || status === "paid") return "success";
  if (status === "inactive" || status === "pending") return "warning";
  if (status === "unpaid") return "danger";
  return "neutral";
}

export function feeStatusLabel(status) {
  return status === "paid" ? "Paid" : "Unpaid";
}

export function feeStatusTone(status) {
  return status === "paid" ? "success" : "danger";
}

/** Row styling: unpaid members stay red until the owner confirms this month's fee. */
export function memberRowClass(member) {
  if (member.status === "inactive") {
    return "border-t border-white/5 bg-[#121216] hover:bg-white/[0.03]";
  }
  if (member.feeStatus === "paid") {
    return "border-t border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15";
  }
  return "border-t border-red-500/30 bg-red-500/10 hover:bg-red-500/15";
}

export function memberCardClass(member) {
  if (member.status === "inactive") {
    return "border-white/10 hover:border-orange-500/40";
  }
  if (member.feeStatus === "paid") {
    return "border-emerald-500/40 bg-emerald-500/10 hover:border-emerald-400/60";
  }
  return "border-red-500/40 bg-red-500/10 hover:border-red-400/60";
}

export function paymentMethodLabel(method) {
  return { cash: "Cash", card: "Card", bank_transfer: "Bank transfer" }[method] || method;
}
