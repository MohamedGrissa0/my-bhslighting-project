"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import {
  BookmarkIcon,
  ClipboardDocumentListIcon,
  CubeIcon,
  NewspaperIcon,
  HeartIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";

interface StatsCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon,
  className,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className={`bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 flex items-center gap-4 shadow-md ${className}`}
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

const statusColors: Record<RecentOrder["status"], string> = {
  Delivered: "bg-green-500",
  Pending: "bg-yellow-400",
  Cancelled: "bg-red-500",
};

const Main: React.FC = () => {
  const [stats, setStats] = useState<{
    // orders?: number;
    spent?: number;
    wishlist?: number;
    categories?: number;
    products?: number;
    articles?: number;
  }>({});

  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([
    { id: 1, product: "Wireless Headphones", date: "Jun 28, 2025", status: "Delivered", amount: 120 },
    { id: 2, product: "Smart Watch", date: "Jun 27, 2025", status: "Pending", amount: 200 },
    { id: 3, product: "Gaming Mouse", date: "Jun 25, 2025", status: "Cancelled", amount: 59 },
    { id: 4, product: "Mechanical Keyboard", date: "Jun 23, 2025", status: "Delivered", amount: 140 },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          categoriesRes,
          productsRes,
          articlesRes,
          // ordersRes,
        ] = await Promise.all([
          axios.get("http://localhost:5000/api/categories"),
          axios.get("http://localhost:5000/api/products"),
          axios.get("http://localhost:5000/api/articles"),
          // axios.get("http://localhost:5000/api/orderhs"), // Assumincg you have orders endpoint
        ]);

        setStats({
          categories: categoriesRes.data.length,
          products: productsRes.data.length,
          articles: articlesRes.data.length,
          // orders: ordersRes.data.length,
          spent: 2430, // static as per your original
          wishlist: 8, // static as per your original
        });

        console.log(stats)
      } catch (err) {
        console.error("Failed to fetch stats", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <main className="min-h-screen p-6 sm:p-10 text-white max-w-7xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-8 select-none">Welcome back</h1>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        <StatsCard
          title="Orders"
          value={stats.orders ?? 24}
          icon={<ClipboardDocumentListIcon className="w-10 h-10 text-green-400" />}
        />
        <StatsCard
          title="Spent"
          value={`$${stats.spent ?? 2430}`}
          icon={<CurrencyDollarIcon className="w-10 h-10 text-blue-400" />}
          className="md:col-span-2"
        />
        <StatsCard
          title="Wishlist Items"
          value={stats.wishlist ?? 8}
          icon={<HeartIcon className="w-10 h-10 text-pink-400" />}
        />
        <StatsCard
          title="Categories"
          value={stats.categories ?? 0}
          icon={<BookmarkIcon className="w-10 h-10 text-yellow-400" />}
        />
        <StatsCard
          title="Products"
          value={stats.products ?? 0}
          icon={<CubeIcon className="w-10 h-10 text-indigo-400" />}
        />
        <StatsCard
          title="Articles"
          value={stats.articles ?? 0}
          icon={<NewspaperIcon className="w-10 h-10 text-red-400" />}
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
              <motion.tr
                key={id}
                className="border-b border-white/10 hover:bg-white/10 transition-colors cursor-default"
                tabIndex={0}
                aria-label={`${product}, ordered on ${date}, status ${status}, amount ${amount} dollars`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: id * 0.1 }}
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
              </motion.tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
};

export default Main;
