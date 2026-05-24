// components/StatsCard.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[rgba(255,255,255,0.07)] backdrop-blur-sm rounded-xl p-6 shadow-md flex items-center gap-4"
      aria-label={`${title}: ${value}`}
    >
      <div className="text-gray-300 text-2xl">{icon}</div>
      <div className="flex flex-col">
        <span className="text-gray-400 text-xs uppercase tracking-wider">{title}</span>
        <span className="text-white text-xl font-semibold">{value}</span>
      </div>
    </motion.div>
  );
};

export default StatsCard;
