"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Role = "viewer" | "admin";
export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

// Generate some mock dates relative to today for accurate Insights
const today = new Date();
const lastMonth = new Date();
lastMonth.setMonth(today.getMonth() - 1);
const fDate = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const INITIAL_DATA: Transaction[] = [
  { id: "1", date: fDate(today), amount: 4500, category: "Salary", type: "income", description: "Monthly Salary" },
  { id: "2", date: fDate(today), amount: 85, category: "Groceries", type: "expense", description: "Whole Foods" },
  { id: "3", date: fDate(lastMonth), amount: 120, category: "Utilities", type: "expense", description: "City Electric" },
  { id: "4", date: fDate(lastMonth), amount: 4500, category: "Salary", type: "income", description: "Monthly Salary" },
  { id: "5", date: fDate(today), amount: 1200, category: "Rent", type: "expense", description: "Apartment Rent" },
];

interface FinanceContextType {
  role: Role;
  setRole: (role: Role) => void;
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
    const [role, setRole] = useState<Role>("viewer");
  
  // Use lazy initialization for local storage
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("finDashTransactions_v2");
      if (saved) {
        try { return JSON.parse(saved); } catch { /* ignore error, fallback to initial */ }
      }
    }
    return INITIAL_DATA;
  });

  // Save to LocalStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem("finDashTransactions_v2", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx: Omit<Transaction, "id">) => {
    const newTx: Transaction = { ...tx, id: Math.random().toString(36).substring(2, 9) };
    setTransactions(prev => [newTx, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <FinanceContext.Provider value={{ role, setRole, transactions, addTransaction, deleteTransaction }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) throw new Error("useFinance must be used within a FinanceProvider");
  return context;
}
