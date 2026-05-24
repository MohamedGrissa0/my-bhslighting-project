'use client';

import {
  Bell,
  UsersThree,
  GearSix,
  List,
  X,
} from 'phosphor-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import React, { useState } from 'react';
import Sidebar from './Sidebar';

export default function Navbar() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      {/* Top Navbar */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        className="w-full px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          <motion.button
            aria-label="Toggle menu"
            onClick={toggleSidebar}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="inline-flex md:hidden items-center justify-center text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 rounded"
            type="button"
          >
            {isSidebarOpen ? <X size={32} /> : <List size={32} />}
          </motion.button>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            aria-hidden="true"
            className="w-5 h-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-sm"
          />

          <span className="text-white font-semibold text-sm sm:text-base select-none">
            Team 1
          </span>

          <span
            className="text-gray-400 text-xs bg-gray-800 px-2 py-0.5 rounded select-none"
            aria-label="Subscription plan status"
          >
            Free
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="relative text-white hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 rounded"
            aria-label="Notifications"
            type="button"
          >
            <Bell size={20} />
            <span
              role="status"
              aria-live="polite"
              className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-semibold"
            >
              4
            </span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="text-white hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 rounded"
            aria-label="Team members"
            type="button"
          >
            <UsersThree size={20} />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="text-white hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 rounded"
            aria-label="Settings"
            type="button"
          >
            <GearSix size={20} />
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-7 h-7 rounded-full overflow-hidden border-2 border-white"
          >
            <div className="relative w-full h-full">
              <Image
                src="https://static.vecteezy.com/system/resources/thumbnails/020/911/740/small_2x/user-profile-icon-profile-avatar-user-icon-male-icon-face-icon-profile-icon-free-png.png"
                alt="User Avatar"
                fill
                className="object-cover"
                draggable={false}
              />
            </div>
          </motion.div>
        </div>
      </nav>

      {/* Mobile Sidebar + Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
            />

            <motion.div
              key="sidebar"
              className="fixed top-0 left-0 w-[260px] h-full z-50 md:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <Sidebar />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
