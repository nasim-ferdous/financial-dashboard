import React, { useMemo, useState } from "react";
import { useUser } from "../context/UserProvider";
import { Search, Trash2, Plus, Calendar, Tag, DollarSign } from "lucide-react";

const TransactionTable = () => {
  const { transactions, role, deleteTransaction } = useUser();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const filteredData = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesSearch =
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterType === "all" || tx.type === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [transactions, searchTerm, filterType]);

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-50 overflow-hidden">
      <div className="p-4 md:p-6 border-b border-emerald-50 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/50">
        <h3 className="text-lg font-bold text-gray-800">Transactions</h3>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 md:flex-none">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border border-emerald-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full md:w-64 bg-emerald-50/30"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="px-4 py-2 border border-emerald-100 rounded-xl text-sm focus:outline-none bg-emerald-50/30 text-gray-700 font-medium"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {role === "admin" && (
            <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition shadow-lg shadow-emerald-200">
              <Plus size={18} /> Add
            </button>
          )}
        </div>
      </div>

      {/* Mobile view */}
      <div className="block md:hidden p-4 space-y-4">
        {filteredData.length > 0 ? (
          filteredData.map((tx) => (
            <div
              key={tx.id}
              className="p-4 rounded-2xl border border-emerald-50 bg-emerald-50/10 space-y-3"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-gray-800">{tx.description}</p>
                  <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                    {tx.category}
                  </span>
                </div>
                <p
                  className={`font-black ${tx.type === "income" ? "text-emerald-600" : "text-rose-500"}`}
                >
                  {tx.type === "income" ? "+" : "-"}$
                  {tx.amount.toLocaleString()}
                </p>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-emerald-50">
                <div className="flex items-center gap-2 text-gray-400 text-xs">
                  <Calendar size={14} />
                  <span>{tx.date}</span>
                </div>
                {role === "admin" && (
                  <button
                    onClick={() => deleteTransaction(tx.id)}
                    className="p-2 bg-rose-50 text-rose-500 rounded-lg"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center py-10 text-gray-400 italic">
            No transactions found.
          </p>
        )}
      </div>

      {/* desktop view */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-emerald-50/50 text-emerald-700 text-xs uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4 font-black">Date</th>
              <th className="px-6 py-4 font-black">Description</th>
              <th className="px-6 py-4 font-black">Category</th>
              <th className="px-6 py-4 font-black">Amount</th>
              {role === "admin" && (
                <th className="px-6 py-4 font-black text-right">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-50">
            {filteredData.map((tx) => (
              <tr
                key={tx.id}
                className="hover:bg-emerald-50/30 transition-colors group"
              >
                <td className="px-6 py-4 text-sm text-gray-500">{tx.date}</td>
                <td className="px-6 py-4 text-sm font-bold text-gray-800">
                  {tx.description}
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 text-[11px] font-black uppercase rounded-lg group-hover:bg-white transition-colors">
                    {tx.category}
                  </span>
                </td>
                <td
                  className={`px-6 py-4 text-sm font-black ${tx.type === "income" ? "text-emerald-600" : "text-rose-500"}`}
                >
                  {tx.type === "income" ? "+" : "-"}$
                  {tx.amount.toLocaleString()}
                </td>
                {role === "admin" && (
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => deleteTransaction(tx.id)}
                      className="p-2 text-gray-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
