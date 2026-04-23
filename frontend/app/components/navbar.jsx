"use client";

import Link from "next/link";
import { useState } from "react";
import LogoutButton from "./logout.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full px-4 sm:px-6 lg:px-8 py-4 bg-white/5 backdrop-blur-md border-b border-white/10">

      <div className="flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-lg sm:text-2xl font-bold text-white">
          💰 ExpenseTracker
        </h1>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="sm:hidden text-white text-2xl"
        >
          ☰
        </button>

        {/* DESKTOP MENU */}
        <div className="hidden sm:flex items-center gap-4">

          {/* PROFILE ICON */}
          <Link href="/profile">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold hover:scale-110 transition shadow-lg">
              👤
            </div>
          </Link>

          {/* LOGIN */}
          <Link href="/login">
            <button className="px-4 py-2 rounded-lg border border-white/30 hover:bg-white/10 transition text-white">
              Login
            </button>
          </Link>

          {/* REGISTER */}
          <Link href="/register">
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 hover:opacity-90 transition text-white">
              Get Started
            </button>
          </Link>

          {/* LOGOUT */}
          <LogoutButton />
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="sm:hidden mt-4 flex flex-col gap-3">

          <Link href="/profile">
            <div className="flex items-center gap-2 text-white">
              👤 <span>Profile</span>
            </div>
          </Link>

          <Link href="/login">
            <button className="w-full px-4 py-2 rounded-lg border border-white/30 text-white">
              Login
            </button>
          </Link>

          <Link href="/register">
            <button className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 text-white">
              Get Started
            </button>
          </Link>

          <LogoutButton />
        </div>
      )}

    </nav>
  );
}