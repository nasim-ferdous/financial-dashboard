import React from "react";
import { useUser } from "../context/UserProvider";
import { Wallet, ArrowUpCircle, ArrowDownCircle } from "lucide-react";

const SummaryCard = () => {
  const { transactions } = useUser();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card
        title="Total Balance"
        amount={balance}
        icon={<Wallet />}
        color="text-indigo-600"
        bg="bg-indigo-50"
      />
      <Card
        title="Total Income"
        amount={income}
        icon={<ArrowUpCircle />}
        color="text-green-600"
        bg="bg-green-50"
      />
      <Card
        title="Total Expenses"
        amount={expenses}
        icon={<ArrowDownCircle />}
        color="text-red-600"
        bg="bg-red-50"
      />
    </div>
  );
};

const Card = ({ title, amount, icon, color, bg }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
        {title}
      </p>
      <h2 className={`text-3xl font-bold mt-1 ${color}`}>
        {amount.toLocaleString()}tk
      </h2>
    </div>
    <div className={`p-4 rounded-xl ${bg} ${color}`}>
      {React.cloneElement(icon, { size: 28 })}
    </div>
  </div>
);

export default SummaryCard;
