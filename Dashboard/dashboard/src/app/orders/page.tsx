"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MagnifyingGlass } from "phosphor-react";
import DateInput from "../Components/DateInput";
import OrdersTable from "../Components/OrdersTable";

const statusItems = [
  { label: "All", bg: "bg-white", text: "text-black", py: "p-1" },
  { label: "pending", bg: "bg-[#403a27]", text: "text-[#f3cf60]" },
  { label: "shipped", bg: "bg-[#1c3f36]", text: "text-[#3cd28b]" },
  { label: "delivered", bg: "bg-[#402d2f]", text: "text-[#ffac7d]" },
  { label: "cancelled", bg: "bg-[#2e3842]", text: "text-[#8b9dab]" },
];

export default function OrdersPage() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState(null); // Date | null
  const [endDate, setEndDate] = useState(null); // Date | null
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch orders
  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:5000/api/orders")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch orders");
        return res.json();
      })
      .then((data) => {
        setOrders(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Parse order date helper (adjust if your date field is different)
  const parseOrderDate = (order) => {
    if (!order.createdAt) return null;
    return new Date(order.createdAt);
  };

  // Compute counts dynamically from orders
  const counts = React.useMemo(() => {
    const countMap = {
      All: orders.length,
      pending: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0,
    };

    for (const order of orders) {
      const status = order.status?.toLowerCase();
      if (status && countMap.hasOwnProperty(status)) {
        countMap[status]++;
      }
    }

    return countMap;
  }, [orders]);

  // Map statusItems to add real counts
  const statusItemsWithCounts = statusItems.map((item) => ({
    ...item,
    count: counts[item.label.toLowerCase()] ?? counts["All"] ?? 0,
  }));

  // Filter orders by status, search, and date range
  const filteredOrders = orders.filter((order) => {
    const matchesStatus = active === "All" || order.status === active;

    const matchesSearch =
      search === "" ||
      order.clientName?.toLowerCase().includes(search.toLowerCase()) ||
      order._id?.toString().includes(search);

    const orderDate = parseOrderDate(order);
    const afterStart = startDate ? orderDate >= startDate : true;
    const beforeEnd = endDate ? orderDate <= endDate : true;

    return matchesStatus && matchesSearch && afterStart && beforeEnd;
  });

  return (
    <div className="min-h-screen text-white px-4 sm:px-6 lg:px-12 py-10">
      <div className="max-w-screen-xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">🧾 Orders List</h1>
          <div className="flex flex-wrap items-center gap-1 text-sm text-gray-400 mt-2">
            <span>Dashboard</span>
            <span>/</span>
            <span>Orders</span>
            <span>/</span>
            <span className="text-white font-medium">List</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-4 shadow-lg"
        >
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8">
            {statusItemsWithCounts.map((item, i) => {
              const isActive = active === item.label;
              return (
                <div key={i} className="flex flex-col items-start">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    onClick={() => setActive(item.label)}
                    className={`flex items-center gap-x-2 cursor-pointer transition-all duration-200 ${
                      isActive ? "opacity-100" : "opacity-80"
                    }`}
                  >
                    <p
                      className={`text-sm sm:text-base font-medium ${
                        isActive ? "text-white" : "text-gray-300"
                      }`}
                    >
                      {item.label}
                    </p>
                    <span
                      className={`rounded-lg text-xs sm:text-sm min-w-[28px] text-center font-semibold ${
                        isActive
                          ? `${item.text.replace("text-", "bg-")} ${item.bg.replace(
                              "bg-",
                              "text-"
                            )}`
                          : `${item.bg} ${item.text}`
                      } ${item.py || "p-2"}`}
                    >
                      {item.count}
                    </span>
                  </motion.div>
                  {isActive && (
                    <motion.div
                      layoutId="active-underline"
                      className="h-[2px] bg-white rounded-full w-full mt-1"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="flex flex-wrap gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 items-center shadow-lg"
        >
          <DateInput
            label="Start Date"
            selectedDate={startDate}
            setSelectedDate={setStartDate}
          />
          <DateInput
            label="End Date"
            selectedDate={endDate}
            setSelectedDate={setEndDate}
          />

          <div className="flex flex-1 items-center gap-x-3 px-4 py-3 border border-[#333e47] rounded-lg focus-within:border-white bg-white/10 backdrop-blur-md transition">
            <MagnifyingGlass size={20} className="text-gray-400" />
            <input
              placeholder="Search customer or order number"
              className="w-full bg-transparent text-sm outline-none text-white placeholder:text-gray-400 p-2"
              onChange={(e) => setSearch(e.target.value)}
              value={search}
            />
          </div>
        </motion.div>

        {loading && <p className="text-gray-300">Loading orders...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}

        {!loading && !error && (
          <OrdersTable orders={filteredOrders} setOrders={setOrders} />
        )}
      </div>
    </div>
  );
}
