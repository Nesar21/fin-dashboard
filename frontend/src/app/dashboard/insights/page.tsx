"use client";

import { useFinance } from "@/components/FinanceContext";
import { Lightbulb, TrendingUp, AlertCircle, ArrowUp, ArrowDown } from "lucide-react";

export default function InsightsPage() {
  const { transactions } = useFinance();

  const expenses = transactions.filter(t => t.type === "expense");
  const income = transactions.filter(t => t.type === "income");

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border rounded-xl bg-gray-50 border-gray-200 border-dashed">
        <Lightbulb className="h-10 w-10 text-gray-300 mb-4" />
        <h3 className="text-lg font-medium text-gray-900">No data available</h3>
        <p className="text-gray-500 mt-1">Add transactions to generate financial insights.</p>
      </div>
    )
  }

  // Savings rate
  const totalExpense = expenses.reduce((a, b) => a + b.amount, 0);
  const totalIncome = income.reduce((a, b) => a + b.amount, 0);
  const savingsRate = totalIncome > 0 ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1) : "0";

  // Highest Category
  const byCategory = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);
  
  let highest = { name: "N/A", value: 0 };
  for (const [name, value] of Object.entries(byCategory)) {
    if (value > highest.value) highest = { name, value };
  }

  // Monthly Comparison
  const currentMonth = new Date().getMonth();
  const expThisMonth = expenses.filter(t => new Date(t.date).getMonth() === currentMonth).reduce((a,b) => a + b.amount, 0);
  const expLastMonth = expenses.filter(t => new Date(t.date).getMonth() === currentMonth - 1).reduce((a,b) => a + b.amount, 0);
  
  let monthDiffText = "You spent about the same as last month.";
  let monthIcon = null;
  
  if (expLastMonth > 0) {
    const diff = ((expThisMonth - expLastMonth) / expLastMonth) * 100;
    if (diff > 0) {
      monthDiffText = `Your expenses are up ${Math.abs(diff).toFixed(0)}% compared to last month.`;
      monthIcon = <ArrowUp className="h-5 w-5 text-red-500" />;
    } else if (diff < 0) {
      monthDiffText = `Your expenses are down ${Math.abs(diff).toFixed(0)}% compared to last month!`;
      monthIcon = <ArrowDown className="h-5 w-5 text-green-500" />;
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Financial Insights</h1>
        <p className="text-gray-500 mt-1">Smart observations based on your transactions.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600"><TrendingUp /></div>
          <div>
            <h3 className="font-semibold text-gray-900">Highest Category</h3>
            <p className="text-sm text-gray-500 mt-1">
              You spent the most on <strong>{highest.name}</strong> (${highest.value.toLocaleString()}).
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600"><AlertCircle /></div>
          <div>
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">Monthly Comparison {monthIcon}</h3>
            <p className="text-sm text-gray-500 mt-1">
              This month: ${expThisMonth.toLocaleString()} vs Last month: ${(expLastMonth).toLocaleString()}.
              <br/>{monthDiffText}
            </p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 rounded-xl border border-green-200 bg-green-50 p-6 shadow-sm flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-green-600"><Lightbulb /></div>
          <div>
            <h3 className="font-medium text-green-900">Global Savings Rate</h3>
            <p className="text-sm text-green-800 mt-1">You are saving <strong>{savingsRate}%</strong> of your all-time recorded income. Aim to keep this above 20%.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
