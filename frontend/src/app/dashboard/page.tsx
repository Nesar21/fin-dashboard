"use client";

import { useFinance } from "@/components/FinanceContext";
import { Wallet, DollarSign, PiggyBank } from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as LineTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Tooltip as PieTooltip, Legend
} from "recharts";

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function DashboardPage() {
  const { transactions } = useFinance();

  const totalIncome = transactions.filter(t => t.type === "income").reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const trendData = [...transactions].reverse().reduce((acc, t) => {
    const prevBalance = acc.length > 0 ? acc[acc.length - 1].balance : 0;
    const newBalance = prevBalance + (t.type === "income" ? t.amount : -t.amount);
    const [y, m, d] = t.date.split("-");
    const safeDate = new Date(Number(y), Number(m) - 1, Number(d));
    acc.push({ 
      date: safeDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), 
      balance: newBalance 
    });
    return acc;
  }, [] as Array<{ date: string; balance: number }>);

  const expensesByCategory = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);
  
  const categoryData = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value })).sort((a,b) => b.value - a.value);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500 mt-1">Summary of your financial activity.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between"><h3 className="text-sm text-gray-500">Total Balance</h3><Wallet className="h-5 w-5 text-blue-500" /></div>
          <p className="mt-4 text-3xl font-bold">${balance.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between"><h3 className="text-sm text-gray-500">Total Income</h3><PiggyBank className="h-5 w-5 text-green-500" /></div>
          <p className="mt-4 text-3xl font-bold">${totalIncome.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between"><h3 className="text-sm text-gray-500">Total Expenses</h3><DollarSign className="h-5 w-5 text-red-500" /></div>
          <p className="mt-4 text-3xl font-bold">${totalExpense.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Balance Trend</h3>
          <div className="h-72 w-full">
            {transactions.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#6b7280" }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#6b7280" }} tickFormatter={(val) => `$${val}`} />
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  <LineTooltip formatter={(val: any) => [`$${Number(val).toLocaleString()}`, "Balance"]} />
                  <Line type="monotone" dataKey="balance" stroke="#3B82F6" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            ) : <div className="flex h-full items-center justify-center text-sm text-gray-400">No transactions yet</div>}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Spending Breakdown</h3>
          <div className="h-72 w-full">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  <PieTooltip formatter={(val: any) => `$${Number(val).toLocaleString()}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-gray-400">No expenses recorded</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
