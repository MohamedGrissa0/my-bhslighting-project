"use client";

import React from "react";
import { motion } from "framer-motion";

interface StatsCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className={`bg-gradient-to-br from-white/10 to-white/5  rounded-2xl p-6 flex items-center gap-4 shadow-md ${className}`}
  >
    {icon && <div className="text-white text-3xl">{icon}</div>}
    <div className="flex flex-col">
      <span className="text-sm text-gray-400 select-none">{title}</span>
      <span className="text-2xl font-semibold text-white">{value}</span>
    </div>
  </motion.div>
);

interface RecentOrder {
  id: number;
  product: string;
  date: string;
  status: "Delivered" | "Pending" | "Cancelled";
  amount: number;
}

const recentOrders: RecentOrder[] = [
  { id: 1, product: "Wireless Headphones", date: "Jun 28, 2025", status: "Delivered", amount: 120 },
  { id: 2, product: "Smart Watch", date: "Jun 27, 2025", status: "Pending", amount: 200 },
  { id: 3, product: "Gaming Mouse", date: "Jun 25, 2025", status: "Cancelled", amount: 59 },
  { id: 4, product: "Mechanical Keyboard", date: "Jun 23, 2025", status: "Delivered", amount: 140 },
];

const statusColors: Record<RecentOrder["status"], string> = {
  Delivered: "bg-green-500",
  Pending: "bg-yellow-400",
  Cancelled: "bg-red-500",
};

const CustomerDashboard: React.FC = () => {
  return (
    <main className="min-h-screen  p-6 sm:p-10 text-white max-w-7xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-8 select-none">Welcome back, Jane Doe</h1>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        <StatsCard
          title="Orders"
          value={24}
          icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" className="w-8 h-8"><path d="M3 7h18M3 12h18M3 17h18" /></svg>}
        />
        <StatsCard
          title="Spent"
          value="$2,430"
          icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" className="w-8 h-8"><path d="M12 1v22M17 5H9a4 4 0 0 0 0 8h8" /></svg>}
          className="md:col-span-2"
        />
        <StatsCard
          title="Wishlist Items"
          value={8}
          icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" className="w-8 h-8"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5a5.5 5.5 0 0 1 11 0c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>}
        />
      </section>

      <section className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg max-w-full overflow-x-auto">
        <h2 className="text-xl font-semibold mb-6 select-none">Recent Orders</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/20">
              <th className="py-3 px-4 text-gray-300 font-medium select-none">Product</th>
              <th className="py-3 px-4 text-gray-300 font-medium select-none">Date</th>
              <th className="py-3 px-4 text-gray-300 font-medium select-none">Status</th>
              <th className="py-3 px-4 text-gray-300 font-medium select-none text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map(({ id, product, date, status, amount }) => (
              <tr
                key={id}
                className="border-b border-white/10 hover:bg-white/10 transition-colors cursor-default"
                tabIndex={0}
                aria-label={`${product}, ordered on ${date}, status ${status}, amount ${amount} dollars`}
              >
                <td className="py-4 px-4 max-w-xs truncate">{product}</td>
                <td className="py-4 px-4">{date}</td>
                <td className="py-4 px-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status]} bg-opacity-80`}
                    aria-label={`Order status: ${status}`}
                  >
                    {status}
                  </span>
                </td>
                <td className="py-4 px-4 text-right font-semibold">${amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
};

export default CustomerDashboard;
