"use client";
import Link from "next/link";

export default function Navbar() {
  return (
      <nav className="fixed top-0 inset-x-0 z-20 bg-[#0b1020]/80 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-white font-semibold">CivicAI</Link>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm px-3 py-2 rounded-lg border border-white/20 hover:bg-white/10">Dashboard</Link>
            <Link href="/micro-projects" className="text-sm px-3 py-2 rounded-lg border border-white/20 hover:bg-white/10">Micro-Projects</Link>
            <Link href="/projects" className="text-sm px-3 py-2 rounded-lg border border-white/20 hover:bg-white/10">My Projects</Link>
            <button
                onClick={() => { localStorage.removeItem("token"); window.location.href = "/login"; }}
                className="text-sm px-3 py-2 rounded-lg border border-white/20 hover:bg-white/10"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>
  );
}
