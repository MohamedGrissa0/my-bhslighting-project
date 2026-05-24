"use client";

import { useMyContext } from "./MyContext";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Toaster } from "react-hot-toast"; // ✅ Import

export default function Layout({ children }: { children: React.ReactNode }) {
  const { Open } = useMyContext();

  return (
    <div
      className={`font-bold bg-gradient-to-b from-[#0f172a] to-[#1e293b] h-full w-full text-white
        md:grid
        ${Open ? "md:grid-cols-[100px_1fr]" : "md:grid-cols-[280px_1fr]"}
        grid-cols-1
      `}
      style={{ fontFamily: "var(--font-public-sans)" }}
    >
      {/* Sidebar visible only on md and above */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Main content takes full width on small screens */}
      <div className="px-6 py-[18px] w-full">
        <Navbar />

        {/* ✅ Hot Toast Toaster */}
        <Toaster position="top-right" toastOptions={{ duration: 4000 }} />

        {children}
      </div>
    </div>
  );
}
