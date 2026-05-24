// components/RecentOrdersTable.tsx
"use client";

import React from "react";

interface Order {
  id: number;
  product: string;
  date: string;
  status: "Delivered" | "Pending" | "Cancelled";
  amount: number;
}

interface RecentOrdersTableProps {
  orders: Order[];
}

const statusColors = {
  Delivered: "bg-green-500 text-green-100",
  Pending: "bg-yellow-400 text-yellow-900",
  Cancelled: "bg-red-500 text-red-100",
};

const RecentOrdersTable: React.FC<RecentOrdersTableProps> = ({ orders }) => {
  return (
    <div className="bg-[rgba(255,255,255,0.07)] backdrop-blur-sm rounded-xl p-6 shadow-md overflow-x-auto max-w-full">
      <h2 className="text-white text-lg font-semibold mb-4">Recent Orders</h2>
      <table className="w-full min-w-[600px] text-gray-300 text-sm">
        <thead>
          <tr className="border-b border-gray-600">
            <th className="py-3 px-4 text-left font-semibold">Product</th>
            <th className="py-3 px-4 text-left font-semibold">Date</th>
            <th className="py-3 px-4 text-left font-semibold">Status</th>
            <th className="py-3 px-4 text-left font-semibold">Amount</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(({ id, product, date, status, amount }) => (
            <tr
              key={id}
              className="border-b border-gray-600 hover:bg-[rgba(255,255,255,0.1)] transition-colors"
            >
              <td className="px-4 py-3 font-semibold text-white">{product}</td>
              <td className="px-4 py-3">{date}</td>
              <td className="px-4 py-3">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status]}`}
                  aria-label={`Order status: ${status}`}
                >
                  {status}
                </span>
              </td>
              <td className="px-4 py-3 font-semibold">${amount.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentOrdersTable;
