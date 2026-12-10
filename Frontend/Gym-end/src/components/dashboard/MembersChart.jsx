/** New members over the last twelve months. */
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function MembersChart({ data = [] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-5">
      <h3 className="mb-4 font-display text-xl text-white sm:text-2xl">New members</h3>
      <div className="h-44 sm:h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="membersFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey="label"
              stroke="#71717a"
              fontSize={11}
              tickLine={false}
              interval="equidistantPreserveStart"
              minTickGap={16}
            />
            <YAxis stroke="#71717a" fontSize={11} allowDecimals={false} tickLine={false} width={28} />
            <Tooltip
              contentStyle={{
                background: "#1a1a21",
                border: "1px solid #2a2a33",
                borderRadius: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="newMembers"
              stroke="#f97316"
              fill="url(#membersFill)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
