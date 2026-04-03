import React from "react";
import { useUser } from "./context/UserProvider";
import FinanceCharts from "./components/FinanceCharts";
import SummaryCard from "./components/SummaryCard";
import TransactionTable from "./components/TransactionTable";
import Insights from "./components/Insights";

function App() {
  const { role, toggleRole } = useUser();

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-teal-50 via-cyan-50 to-emerald-50 text-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-700 tracking-tight">
              Finance DashBoard
            </h1>
            <p className="text-emerald-900/70 font-medium">
              Financial Analysis Of Your Transactions With Insights
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-xl shadow-emerald-500/10 border border-emerald-100">
            <span className="text-xs font-bold uppercase text-emerald-600/60 px-2 tracking-widest">
              Mode: {role}
            </span>
            <button
              onClick={toggleRole}
              className="bg-gray-900 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-gray-800 transition-all shadow-md active:scale-95"
            >
              Switch Role
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="space-y-8">
          <SummaryCard />

          <div className="grid grid-cols-1 gap-8">
            <FinanceCharts />
          </div>

          {/* Transaction Section - White Card for high contrast on the mint bg */}
          <section className="bg-white p-6 rounded-3xl shadow-2xl shadow-emerald-500/5 border border-emerald-50/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-8 w-1.5 bg-emerald-500 rounded-full"></div>
              <h3 className="text-xl font-bold text-gray-900">Activity Log</h3>
            </div>
            {/* Keeping table text dark for readability */}
            <div className="text-gray-900">
              <TransactionTable />
            </div>
          </section>

          {/* Insights Section */}
          <section className="pb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-8 w-1.5 bg-cyan-500 rounded-full"></div>
              <h3 className="text-xl font-bold text-gray-900">AI Analysis</h3>
            </div>
            <Insights />
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-10 py-8 text-center text-emerald-900/50 text-sm border-t border-emerald-100">
          © 2026 FINANCE DASHBOARD
        </footer>
      </div>
    </div>
  );
}

export default App;
