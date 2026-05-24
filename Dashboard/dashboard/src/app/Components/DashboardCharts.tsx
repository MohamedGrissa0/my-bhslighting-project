"use client";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";

const donutData = [
  { name: "Mac", value: 400, color: "#A0F0C2" },
  { name: "Window", value: 600, color: "#00796B" },
  { name: "iOS", value: 300, color: "#004D40" },
  { name: "Android", value: 800, color: "#26A69A" },
];

const barData = [
  { name: "Jan", Asia: 20, Europe: 10, Americas: 5 },
  { name: "Feb", Asia: 25, Europe: 20, Americas: 15 },
  { name: "Mar", Asia: 20, Europe: 15, Americas: 10 },
  { name: "Apr", Asia: 20, Europe: 10, Americas: 5 },
  { name: "May", Asia: 30, Europe: 20, Americas: 15 },
  { name: "Jun", Asia: 25, Europe: 15, Americas: 10 },
  { name: "Jul", Asia: 35, Europe: 20, Americas: 10 },
  { name: "Aug", Asia: 30, Europe: 20, Americas: 10 },
  { name: "Sep", Asia: 20, Europe: 10, Americas: 5 },
  { name: "Oct", Asia: 30, Europe: 20, Americas: 15 },
  { name: "Nov", Asia: 15, Europe: 10, Americas: 5 },
  { name: "Dec", Asia: 20, Europe: 15, Americas: 10 },
];

const COLORS = donutData.map((item) => item.color);

export default function DashboardCharts() {
  const [year] = useState("2023");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white">
      <div className="bg-[#1c252e] rounded-xl p-6 shadow-lg relative overflow-hidden">
        <p className="text-sm mb-6">Current download</p>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={donutData}
              innerRadius={60}
              outerRadius={80}
              dataKey="value"
            >
              {donutData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <p className="text-center text-xl font-bold absolute top-[100px] left-0 right-0">
          188,245
        </p>
        <div className="flex justify-around mt-20 text-xs">
          {donutData.map((os) => (
            <div key={os.name} className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: os.color }}
              ></span>
              <span>{os.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#1c252e] rounded-xl p-6 shadow-lg">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm">Area installed</p>
            <p className="text-xs text-gray-400">(+43%) than last year</p>
            <div className="flex gap-4 mt-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#26A69A]"></span>
                <span>Asia</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FFC107]"></span>
                <span>Europe</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#29B6F6]"></span>
                <span>Americas</span>
              </div>
            </div>
          </div>
          <div className="bg-[#334155] px-3 py-1 rounded-md text-sm">{year}</div>
        </div>

        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={barData} stackOffset="expand">
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "none" }} />
            <Bar dataKey="Asia" stackId="a" fill="#26A69A" />
            <Bar dataKey="Europe" stackId="a" fill="#FFC107" />
            <Bar dataKey="Americas" stackId="a" fill="#29B6F6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
