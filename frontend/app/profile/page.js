"use client";

import { useEffect, useState } from "react";
import LogoutButton from "../components/logout";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/me", {
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <p className="text-gray-400 animate-pulse">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 flex items-center justify-center">

      {/* MAIN CARD */}
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-8 text-center sm:text-left">

          {/* AVATAR */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-xl sm:text-2xl font-bold shadow-lg">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold">
              {user?.name}
            </h1>
            <p className="text-gray-400 text-sm sm:text-base">
              {user?.email}
            </p>

            <div className="mt-2 inline-block text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400">
              Active Account
            </div>
          </div>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

          <div className="bg-white/5 hover:bg-white/10 transition p-4 rounded-xl border border-white/10">
            <p className="text-gray-400 text-xs sm:text-sm">Account Status</p>
            <p className="text-green-400 font-semibold mt-1">Active</p>
          </div>

          <div className="bg-white/5 hover:bg-white/10 transition p-4 rounded-xl border border-white/10">
            <p className="text-gray-400 text-xs sm:text-sm">Role</p>
            <p className="font-semibold mt-1">User</p>
          </div>

        </div>

        {/* INFO */}
        <div className="space-y-4 mb-8">

          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <p className="text-gray-400 text-xs sm:text-sm">Full Name</p>
            <p className="font-semibold mt-1">{user?.name}</p>
          </div>

          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <p className="text-gray-400 text-xs sm:text-sm">Email Address</p>
            <p className="font-semibold mt-1 break-all">
              {user?.email}
            </p>
          </div>

        </div>

        {/* FOOTER ACTIONS */}
        <div className="flex flex-col sm:flex-row justify-between gap-3 sm:items-center">

          

          <div className="w-full sm:w-auto">
            <LogoutButton />
          </div>

        </div>

      </div>
    </div>
  );
}