import React from "react";
import { useUser } from "../context/UserProvider";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = ["#10b981", "#0d9488", "#0891b2", "#22c55e", "#84cc16"];

const FinanceCharts = () => {
  const { transactions } = useUser();

  //  Bar Chart
  const barData = transactions.slice(-5).map((t) => ({
    name: t.date.split("-").slice(1).join("/"),
    amount: t.amount,
  }));

  // Pie chart
  const categoryData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      const found = acc.find((item) => item.name === t.category);
      if (found) found.value += t.amount;
      else acc.push({ name: t.category, value: t.amount });
      return acc;
    }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-8">
      {/* Trend Chart */}
      <div className="bg-white p-4 md:p-6 rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-50 transition-all hover:shadow-emerald-500/10">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-5 w-1 bg-emerald-500 rounded-full"></div>
          <h3 className="text-lg font-bold text-gray-800">Recent Activity</h3>
        </div>

        <div className="h-56 md:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f0fdf4"
              />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
              />
              <Tooltip
                cursor={{ fill: "#f0fdf4" }}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                }}
              />
              {/* Bar color changed to Emerald-500 */}
              <Bar
                dataKey="amount"
                fill="#10b981"
                radius={[6, 6, 0, 0]}
                barSize={30}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Breakdown Chart */}
      <div className="bg-white p-4 md:p-6 rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-50 transition-all hover:shadow-emerald-500/10">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-5 w-1 bg-cyan-500 rounded-full"></div>
          <h3 className="text-lg font-bold text-gray-800">
            Spending Breakdown
          </h3>
        </div>

        <div className="h-56 md:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                innerRadius="60%"
                outerRadius="80%"
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default FinanceCharts;
