/** Register a new gym member. */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { memberService } from "../../services/memberService.js";
import { useAuth } from "../../hooks/useAuth.js";
import MemberForm from "../../components/members/MemberForm.jsx";
import { todayIso } from "../../utils/formatDate.js";

export default function AddMember() {
  const navigate = useNavigate();
  const { settings } = useAuth();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "male",
    dateOfBirth: "",
    joinDate: todayIso(),
    membershipType: "standard",
    monthlyFee: settings?.defaultMonthlyFee || 3000,
    status: "active",
    address: "",
    emergencyContact: "",
    notes: "",
  });

  useEffect(() => {
    if (settings?.defaultMonthlyFee) {
      setValues((v) => ({ ...v, monthlyFee: v.monthlyFee || settings.defaultMonthlyFee }));
    }
  }, [settings]);

  async function onSubmit() {
    setError("");
    setSubmitting(true);
    try {
      const { data } = await memberService.create(values);
      navigate(`/members/${data.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#121216] p-4 animate-fade-up sm:p-6">
      {error && (
        <p className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
          {error}
        </p>
      )}
      <MemberForm
        values={values}
        onChange={setValues}
        onSubmit={onSubmit}
        submitting={submitting}
        submitLabel="Add member"
      />
    </div>
  );
}
