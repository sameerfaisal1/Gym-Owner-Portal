/** Labeled text/date/number input with a consistent dark gym style. */
export default function Input({ label, id, className = "", ...props }) {
  const inputId = id || props.name;
  return (
    <label className={`block ${className}`}>
      {label && (
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-zinc-400">
          {label}
        </span>
      )}
      <input
        id={inputId}
        className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-base text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20 sm:text-sm"
        {...props}
      />
    </label>
  );
}
