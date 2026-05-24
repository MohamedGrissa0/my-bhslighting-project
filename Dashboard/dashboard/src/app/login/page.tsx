// app/login/page.tsx or pages/login.tsx

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1 },
  }),
};

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500); // simulate API call
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#0b111c] text-white">
      {/* Left Side */}
      <div className="relative w-full lg:w-1/2 bg-gradient-to-b from-[#101823] to-[#0b111c] p-10 flex flex-col items-center justify-center text-center">
        <div className="max-w-sm mx-auto hidden md:block">
          <motion.h1
            className="text-3xl sm:text-4xl font-semibold mb-3"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            Hi, Welcome back
          </motion.h1>
          <motion.p
            className="text-gray-400 mb-10"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            custom={2}
          >
            More effectively with optimized workflows.
          </motion.p>

          {/* Illustration (replace src as needed) */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            custom={3}
            className="w-full"
          >
            <Image
              src="https://pub-c5e31b5cdafb419fb247a8ac2e78df7a.r2.dev/public/assets/illustrations/illustration-dashboard.webp" // Place image in /public/
              alt="Login Illustration"
              width={400}
              height={400}
              className="mx-auto"
            />
          </motion.div>

          {/* Auth Logos */}
          <div className="flex justify-center gap-4 mt-8 opacity-60">
            {["firebase", "auth0", "supabase", "stripe"].map((provider, i) => (
              <motion.div
                key={provider}
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                custom={4 + i}
              >
                <Image
                  src={`/logos/${provider}.svg`}
                  alt={provider}
                  width={24}
                  height={24}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side (Form) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 lg:px-20 py-16">
        <motion.div
          className="w-full max-w-md space-y-8"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Sign in to your account</h2>
            <p className="text-sm text-gray-400 mt-2">
              Don’t have an account?{" "}
              <a href="#" className="text-green-500 hover:underline">
                Get started
              </a>
            </p>
          </div>

          {/* Demo Credentials Box */}
          <div className="bg-blue-600/90 text-sm text-white p-3 rounded-lg space-y-1">
            <p>
              <span className="font-semibold">Use</span>{" "}
              <span className="underline">demo@minimals.cc</span> with password{" "}
              <span className="underline">@2Minimal</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  defaultValue="demo@minimals.cc"
                  className="mt-1 w-full rounded-md border border-gray-700 bg-transparent px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="flex justify-between text-sm font-medium text-gray-300"
                >
                  <span>Password</span>
                  <a href="#" className="text-sm text-gray-400 hover:underline">
                    Forgot password?
                  </a>
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  defaultValue="@2Minimal"
                  required
                  className="mt-1 w-full rounded-md border border-gray-700 bg-transparent px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-white text-[#0b111c] font-semibold py-3 rounded-md hover:bg-gray-100 transition"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
