/**
 * Add / edit member form.
 * Used on the Add Member page and on the member detail page when editing.
 */
import Input from "../ui/Input.jsx";
import Select from "../ui/Select.jsx";
import Button from "../ui/Button.jsx";

export default function MemberForm({
  values,
  onChange,
  onSubmit,
  submitting,
  submitLabel = "Save member",
}) {
  const set = (field) => (e) => onChange({ ...values, [field]: e.target.value });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="space-y-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Full name" required value={values.fullName} onChange={set("fullName")} />
        <Input label="Phone" required value={values.phone} onChange={set("phone")} />
        <Input label="Email" type="email" value={values.email} onChange={set("email")} />
        <Select label="Gender" value={values.gender} onChange={set("gender")}>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </Select>
        <Input
          label="Date of birth"
          type="date"
          value={values.dateOfBirth || ""}
          onChange={set("dateOfBirth")}
        />
        <Input label="Join date" type="date" required value={values.joinDate} onChange={set("joinDate")} />
        <Select label="Membership" value={values.membershipType} onChange={set("membershipType")}>
          <option value="basic">Basic</option>
          <option value="standard">Standard</option>
          <option value="premium">Premium</option>
        </Select>
        <Input
          label="Monthly fee"
          type="number"
          min="0"
          required
          value={values.monthlyFee}
          onChange={set("monthlyFee")}
        />
        <Select label="Status" value={values.status} onChange={set("status")}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </Select>
        <Input
          label="Emergency contact"
          value={values.emergencyContact || ""}
          onChange={set("emergencyContact")}
        />
        <Input
          label="Address"
          className="md:col-span-2"
          value={values.address || ""}
          onChange={set("address")}
        />
        <label className="block md:col-span-2">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-zinc-400">
            Notes
          </span>
          <textarea
            rows={3}
            value={values.notes || ""}
            onChange={set("notes")}
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-base text-white outline-none focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20 sm:text-sm"
          />
        </label>
      </div>
      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
