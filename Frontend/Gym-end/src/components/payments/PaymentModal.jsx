/**
 * Modal to record or edit a monthly fee payment.
 * Amount defaults to the member's monthly fee.
 * Owner must double-check on a confirm step before the member turns green.
 */
import { useEffect, useState } from "react";
import Modal from "../ui/Modal.jsx";
import Input from "../ui/Input.jsx";
import Select from "../ui/Select.jsx";
import Button from "../ui/Button.jsx";
import { currentMonth, monthLabel, todayIso } from "../../utils/formatDate.js";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { paymentMethodLabel } from "../../utils/memberStatus.js";

const empty = {
  memberId: "",
  amount: "",
  paymentMonth: currentMonth(),
  paymentDate: todayIso(),
  method: "cash",
  status: "paid",
  notes: "",
};

export default function PaymentModal({
  open,
  onClose,
  onSubmit,
  members = [],
  initial,
  submitting,
  currency = "PKR",
}) {
  const [values, setValues] = useState(empty);
  const [step, setStep] = useState("form");

  useEffect(() => {
    if (!open) {
      setStep("form");
      return;
    }
    setStep("form");
    if (initial) {
      setValues({
        memberId: String(initial.memberId || initial.id || ""),
        amount: initial.amount ?? initial.monthlyFee ?? "",
        paymentMonth: initial.paymentMonth || currentMonth(),
        paymentDate: initial.paymentDate || todayIso(),
        method: initial.method || "cash",
        status: initial.status || "paid",
        notes: initial.notes || "",
        // Only keep id when this is an existing payment row (has a billed month + method).
        id: initial.paymentDate && initial.method ? initial.id : undefined,
      });
    } else {
      setValues(empty);
    }
  }, [open, initial]);

  const set = (field) => (e) => {
    const next = { ...values, [field]: e.target.value };
    if (field === "memberId") {
      const member = members.find((m) => String(m.id) === e.target.value);
      if (member) next.amount = member.monthlyFee;
    }
    setValues(next);
  };

  const selected = members.find((m) => String(m.id) === String(values.memberId));
  const isEdit = Boolean(values.id);

  function handleClose() {
    setStep("form");
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={
        step === "confirm"
          ? "Confirm this fee"
          : isEdit
            ? "Edit payment"
            : "Record payment"
      }
    >
      {step === "form" ? (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setStep("confirm");
          }}
        >
          <Select label="Member" required value={values.memberId} onChange={set("memberId")}>
            <option value="">Select member</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.fullName} — {m.phone}
              </option>
            ))}
          </Select>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Amount" type="number" min="1" required value={values.amount} onChange={set("amount")} />
            <Input
              label="For month"
              type="month"
              required
              value={values.paymentMonth}
              onChange={set("paymentMonth")}
            />
            <Input
              label="Payment date"
              type="date"
              required
              value={values.paymentDate}
              onChange={set("paymentDate")}
            />
            <Select label="Method" value={values.method} onChange={set("method")}>
              <option value="cash">Cash</option>
              <option value="card">Card</option>
              <option value="bank_transfer">Bank transfer</option>
            </Select>
            <Input label="Notes" value={values.notes} onChange={set("notes")} />
          </div>
          <p className="text-xs text-zinc-500">
            Next you will double-check this fee. The member stays red until you confirm.
          </p>
          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <Button variant="ghost" type="button" className="w-full sm:w-auto" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" className="w-full sm:w-auto">
              Review & confirm
            </Button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-zinc-400">
            Please double-check before marking this member paid. After confirm they turn
            green for {monthLabel(values.paymentMonth)}.
          </p>
          <dl className="space-y-2 rounded-xl border border-white/10 bg-black/30 p-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Member</dt>
              <dd className="text-white">{selected?.fullName || "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Month</dt>
              <dd className="text-white">{monthLabel(values.paymentMonth)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Amount</dt>
              <dd className="font-semibold text-orange-400">
                {formatCurrency(values.amount, currency)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Method</dt>
              <dd className="text-white">{paymentMethodLabel(values.method)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Date</dt>
              <dd className="text-white">{values.paymentDate}</dd>
            </div>
          </dl>
          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <Button variant="ghost" type="button" className="w-full sm:w-auto" onClick={() => setStep("form")}>
              Back
            </Button>
            <Button
              type="button"
              className="w-full sm:w-auto"
              disabled={submitting}
              onClick={() => onSubmit({ ...values, status: "paid" })}
            >
              {submitting ? "Confirming…" : "Confirm & mark paid"}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
