"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CreditCard, BarChart3, Wallet, UserCircle } from "lucide-react";
import { FinanceProvider, useFinance } from "@/components/FinanceContext";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Transactions", href: "/dashboard/transactions", icon: CreditCard },
  { label: "Insights", href: "/dashboard/insights", icon: BarChart3 },
];

function DashboardSidebar() {
  const pathname = usePathname();
  const { role, setRole } = useFinance();

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-gray-200 bg-white" style={{ position: "sticky", top: 0, height: "100vh" }}>
      <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-100">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <Wallet className="h-5 w-5" />
        </div>
        <span className="text-lg font-bold text-gray-900 tracking-tight">FinDash</span>
      </div>

      <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</p>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"}`}>
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-gray-100">
        <div className="flex flex-col gap-2 rounded-xl bg-gray-50 p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-gray-700">Role:</span>
            <select value={role} onChange={(e) => setRole(e.target.value as "viewer" | "admin")} className="bg-white border border-gray-200 rounded px-2 py-1 text-gray-700 text-xs focus:ring-1 focus:ring-blue-500 cursor-pointer">
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-200">
             <UserCircle className="h-8 w-8 text-gray-400" />
             <div className="flex-1 min-w-0"><p className="truncate text-sm font-medium text-gray-900">Demo User</p></div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function MobileNav() {
  const pathname = usePathname();
  const { role, setRole } = useFinance();
  
  return (
    <>
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center gap-2 text-blue-600 font-bold"><Wallet className="h-5 w-5" /> FinDash</div>
        <select value={role} onChange={(e) => setRole(e.target.value as "viewer" | "admin")} className="bg-gray-50 border border-gray-200 rounded px-2 py-1 text-gray-700 text-xs">
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 pb-safe">
        <div className="flex justify-around items-center px-2 py-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={`flex flex-col items-center p-2 min-w-16 ${isActive ? "text-blue-600" : "text-gray-500"}`}>
                <Icon className="h-5 w-5 mb-1" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <FinanceProvider>
      <div className="flex min-h-screen bg-gray-50 pb-16 md:pb-0">
        <DashboardSidebar />
        <main className="flex-1 overflow-auto flex flex-col">
          <MobileNav />
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 lg:px-12 w-full">
            {children}
          </div>
        </main>
      </div>
    </FinanceProvider>
  );
}
