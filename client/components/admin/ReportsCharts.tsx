import { useQuery } from "@tanstack/react-query";
import { ResponsiveContainer, ComposedChart, XAxis, YAxis, Tooltip, Legend, CartesianGrid, Bar, Line } from "recharts";
import { apiFetch } from "@/lib/api";

export default function ReportsCharts() {
  const { data, isLoading } = useQuery({ queryKey: ["admin:reports"], queryFn: async () => await apiFetch('/api/admin/reports') });
  const items = data?.data ?? [];

  return (
    <div className="rounded-xl border bg-card p-4">
      <h3 className="text-right text-lg font-semibold mb-2">گزارشات 30 روزه</h3>
      {isLoading ? (
        <div className="text-right text-muted-foreground">در حال بارگذاری...</div>
      ) : (
        <div style={{ width: '100%', height: 320 }} className="-mr-4">
          <ResponsiveContainer>
            <ComposedChart data={items} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" reversed={true} tick={{ fontSize: 12 }} />
              <YAxis yAxisId="left" orientation="right" />
              <YAxis yAxisId="right" orientation="left" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="orders" name="تعداد سفارش" barSize={20} fill="#8884d8" />
              <Line yAxisId="right" type="monotone" dataKey="revenue" name="درآمد (IRR)" stroke="#82ca9d" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
