"use client";

import { useState } from "react";
import { useFinance } from "@/components/FinanceContext";
import { Plus, Search, Trash2, ArrowUpRight, ArrowDownRight, ArrowDownUp } from "lucide-react";

export default function TransactionsPage() {
  const { transactions, role, addTransaction, deleteTransaction } = useFinance();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all");
  
  // Sorting State
  const [sortConfig, setSortConfig] = useState<{ key: "date" | "amount"; dir: "asc" | "desc" } | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newTx, setNewTx] = useState({ date: "", amount: "", category: "", type: "expense" as "income" | "expense", description: "" });

  // Filter & Sort Logic
    const filtered = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || t.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch && (filterType === "all" || t.type === filterType);
  });

  if (sortConfig) {
    filtered.sort((a, b) => {
      if (sortConfig.key === "amount") {
        return sortConfig.dir === "asc" ? a.amount - b.amount : b.amount - a.amount;
      } else {
        const da = new Date(a.date).getTime();
        const db = new Date(b.date).getTime();
        return sortConfig.dir === "asc" ? da - db : db - da;
      }
    });
  }

  const handleSort = (key: "date" | "amount") => {
    let dir: "asc" | "desc" = "asc";
    if (sortConfig?.key === key && sortConfig.dir === "asc") dir = "desc";
    setSortConfig({ key, dir });
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTx.date || !newTx.amount || !newTx.category) return;
    addTransaction({ ...newTx, amount: parseFloat(newTx.amount) });
    setIsAdding(false);
    setNewTx({ date: "", amount: "", category: "", type: "expense", description: "" });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
        {role === "admin" && (
          <button onClick={() => setIsAdding(!isAdding)} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 w-full sm:w-auto justify-center">
            <Plus className="h-4 w-4" /> Add Transaction
          </button>
        )}
      </div>

      {isAdding && role === "admin" && (
        <form onSubmit={handleAdd} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">New Transaction</h3>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            <input type="date" required value={newTx.date} onChange={e => setNewTx({...newTx, date: e.target.value})} className="border border-gray-300 rounded px-3 py-2 text-sm" />
            <input type="number" step="0.01" required placeholder="Amount" value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} className="border border-gray-300 rounded px-3 py-2 text-sm" />
            <input type="text" required placeholder="Description" value={newTx.description} onChange={e => setNewTx({...newTx, description: e.target.value})} className="border border-gray-300 rounded px-3 py-2 text-sm" />
            <input type="text" required placeholder="Category" value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})} className="border border-gray-300 rounded px-3 py-2 text-sm" />
            <select value={newTx.type} onChange={e => setNewTx({...newTx, type: e.target.value as "income" | "expense"})} className="border border-gray-300 rounded px-3 py-2 text-sm bg-white">
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div className="mt-4 flex justify-end">
            <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-sm text-white">Save Transaction</button>
          </div>
        </form>
      )}

      <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="border-b border-gray-200 px-5 py-4 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50/50">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input type="text" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg w-full" />
          </div>
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto">
            {["all", "income", "expense"].map(t => (
              <button key={t} onClick={() => setFilterType(t as "all" | "income" | "expense")} className={`px-3 py-1.5 text-xs rounded-md capitalize whitespace-nowrap ${filterType === t ? "bg-gray-800 text-white" : "border text-gray-600 hover:bg-gray-50"}`}>{t}</button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase border-b border-gray-200">
              <tr>
                <th className="px-5 py-3 cursor-pointer hover:text-gray-900 group" onClick={() => handleSort("date")}>
                  Date <ArrowDownUp className="inline h-3 w-3 ml-1 opacity-50 group-hover:opacity-100" />
                </th>
                <th className="px-5 py-3">Description</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3 text-right cursor-pointer hover:text-gray-900 group" onClick={() => handleSort("amount")}>
                  Amount <ArrowDownUp className="inline h-3 w-3 ml-1 opacity-50 group-hover:opacity-100" />
                </th>
                {role === "admin" && <th className="px-5 py-3 text-center">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={role === "admin" ? 5 : 4} className="px-5 py-12 text-center text-gray-400">
                    No transactions match your search/filters.
                  </td>
                </tr>
              ) : (
                filtered.map(tx => (
                  <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 whitespace-nowrap">
                      {(() => {
                        const [y, m, d] = tx.date.split("-");
                        return new Date(Number(y), Number(m) - 1, Number(d)).toLocaleDateString();
                      })()}
                    </td>
                    <td className="px-5 py-4 font-medium text-gray-900">{tx.description}</td>
                    <td className="px-5 py-4"><span className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-600">{tx.category}</span></td>
                    <td className={`px-5 py-4 text-right font-medium whitespace-nowrap ${tx.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>
                      {tx.type === 'income' ? <ArrowUpRight className="h-3.5 w-3.5 inline mr-1" /> : <ArrowDownRight className="h-3.5 w-3.5 inline mr-1 text-red-500" />}
                      ${tx.amount.toLocaleString()}
                    </td>
                    {role === "admin" && (
                      <td className="px-5 py-4 text-center">
                        <button onClick={() => deleteTransaction(tx.id)} className="text-gray-400 mx-auto hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
