import React, { useMemo } from "react";
import { useUser } from "../context/UserProvider";
import { Lightbulb, TrendingUp, Target, Zap } from "lucide-react";

const Insights = () => {
  const { transactions } = useUser();

  const insights = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const income = transactions.filter((t) => t.type === "income");

    // Find Highest Spending Category
    const categoryTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    const topCategory = Object.keys(categoryTotals).reduce(
      (a, b) => (categoryTotals[a] > categoryTotals[b] ? a : b),
      "N/A"
    );

    //  Calculation logic
    const totalSpent = expenses.reduce((acc, t) => acc + t.amount, 0);
    const totalEarned = income.reduce((acc, t) => acc + t.amount, 0);
    const averageSpent = totalSpent / (expenses.length || 1);

    return [
      {
        title: "Top Category",
        value: topCategory,
        desc: `Mainly spent on ${topCategory} this period.`,
        icon: <TrendingUp size={20} />,
        textColor: "text-emerald-600",
        bg: "bg-emerald-50",
        border: "border-emerald-100",
      },
      {
        title: "Avg. Transaction",
        value: `$${Math.round(averageSpent).toLocaleString()}`,
        desc: "Average cost per expense item.",
        icon: <Zap size={20} />,
        textColor: "text-cyan-600",
        bg: "bg-cyan-50",
        border: "border-cyan-100",
      },
      {
        title: "Savings Status",
        value: totalEarned > totalSpent ? "Positive" : "Alert",
        desc: totalEarned > totalSpent ? "Income exceeds your spending." : "Expenses are climbing high.",
        icon: <Target size={20} />,
        textColor: "text-teal-600",
        bg: "bg-teal-50",
        border: "border-teal-100",
      },
    ];
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {insights.map((item, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-50 flex items-start gap-4 transition-transform hover:scale-[1.02] duration-300"
        >
          <div className={`p-3 rounded-2xl ${item.bg} ${item.textColor} border ${item.border} shadow-inner`}>
            {item.icon}
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">
              {item.title}
            </p>
            <h4 className="text-xl font-black text-gray-800 tracking-tight">
              {item.value}
            </h4>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Insights;