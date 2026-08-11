"use client";

import Link from "next/link";

const logout = () => {

  localStorage.removeItem("token");

  window.location.href = "/login";
};

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
  href="/home"
  className="text-xl font-bold tracking-wide hover:text-blue-400 transition"
>
  🔐 Krypt-O-Lab
</Link>

        <div className="flex gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="/playground">Playground</Link>
          <Link href="/visualizer">Visualizer</Link>
          <Link href="/analysis">Analysis</Link>
          <Link href="/attack">Attack</Link>
          <Link href="/quiz">Quiz</Link>
          <Link href="/dashboard">Dashboard</Link>

          <button
  onClick={logout}
  className="px-4 py-0.5 bg-red-600 rounded-xl"
>

  Logout

</button>
        </div>

      </div>
    </nav>
  );
}