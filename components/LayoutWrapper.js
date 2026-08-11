"use client";

import Navbar from "@/components/Navbar";

export default function LayoutWrapper({ children }) {
  return (
    <div className="min-h-screen relative text-white">

      {/* Navbar */}
      <Navbar />

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-3xl rounded-full top-20 left-20"></div>
      <div className="absolute w-[400px] h-[400px] bg-purple-600/20 blur-3xl rounded-full bottom-20 right-20"></div>

      {/* Page Content */}
      <div className="relative pt-24 px-6">
        {children}
      </div>

    </div>
  );
}