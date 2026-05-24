"use client";

import { Users } from "phosphor-react";
import { motion } from "framer-motion";
import React from "react";

const ActiveUsersCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#1c252e] rounded-xl p-6 w-full flex items-center gap-4 shadow-lg"
    >
      <div className="bg-[#334155] p-3 rounded-full">
        <Users size={28} className="text-white" />
      </div>
      <div>
        <p className="text-sm text-gray-400">Active Users</p>
        <p className="text-2xl font-semibold">1,240</p>
      </div>
    </motion.div>
  );
};

export default ActiveUsersCard;
