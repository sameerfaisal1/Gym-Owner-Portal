/** Monthly fee revenue over the last twelve months. */
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function RevenueChart({ data = [], currency = "PKR" }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-5">
      <h3 className="mb-4 font-display text-xl text-white sm:text-2xl">Fee revenue</h3>
      <div className="h-44 sm:h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey="label"
              stroke="#71717a"
              fontSize={11}
              tickLine={false}
              interval="equidistantPreserveStart"
              minTickGap={16}
            />
            <YAxis stroke="#71717a" fontSize={11} tickLine={false} width={32} />
            <Tooltip
              formatter={(value) => formatCurrency(value, currency)}
              contentStyle={{
                background: "#1a1a21",
                border: "1px solid #2a2a33",
                borderRadius: 12,
              }}
            />
            <Bar dataKey="revenue" fill="#fb923c" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
