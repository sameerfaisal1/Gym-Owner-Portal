/** Simple table wrapper used by member and payment lists. Columns may be strings or { label, className }. */
export default function Table({ columns, children, empty, loading }) {
  return (
    <div className="-mx-4 overflow-x-auto rounded-none border-y border-white/10 bg-[#121216] sm:mx-0 sm:rounded-2xl sm:border">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-500">
          <tr>
            {columns.map((col, i) => {
              const label = typeof col === "string" ? col : col.label;
              const className = typeof col === "string" ? "" : col.className || "";
              return (
                <th key={label || i} className={`whitespace-nowrap px-3 py-3 font-medium sm:px-4 ${className}`}>
                  {label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-10 text-center text-zinc-500 sm:px-4">
                Loading…
              </td>
            </tr>
          ) : null}
          {!loading && empty ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-10 text-center text-zinc-500 sm:px-4">
                {empty}
              </td>
            </tr>
          ) : null}
          {children}
        </tbody>
      </table>
    </div>
  );
}
