/** Small colored status pill used on member and payment tables. */
const tones = {
  success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  warning: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  danger: "bg-red-500/15 text-red-400 border-red-500/20",
  ember: "bg-orange-500/15 text-orange-400 border-orange-500/20",
  neutral: "bg-zinc-500/15 text-zinc-300 border-zinc-500/20",
};

export default function Badge({ children, tone = "neutral" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${tones[tone] || tones.neutral}`}
    >
      {children}
    </span>
  );
}
