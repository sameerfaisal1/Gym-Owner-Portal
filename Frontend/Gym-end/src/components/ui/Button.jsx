/** Primary / ghost / danger buttons used across the admin UI. */
const variants = {
  primary:
    "bg-orange-500 text-black hover:bg-orange-400 shadow-[0_0_24px_rgba(249,115,22,0.25)]",
  ghost: "bg-white/5 text-zinc-100 hover:bg-white/10 border border-white/10",
  danger: "bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-500/20",
  subtle: "bg-orange-500/10 text-orange-300 hover:bg-orange-500/20 border border-orange-500/20",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
