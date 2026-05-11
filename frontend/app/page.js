"use client";

import Link from "next/link";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
          Track Your Expenses <br />
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">
            Like a Pro
          </span>
        </h1>

        <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg text-gray-300 max-w-2xl">
          Manage your daily spending, analyze your habits, and stay in control
          of your finances with a powerful and easy-to-use dashboard.
        </p>

        {/* BUTTONS */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">

          <Link href="/dashboard">
            <button className="w-full sm:w-auto  px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold shadow-lg hover:scale-105 active:scale-95 transition cursor-pointer">
              Go to Dashboard
            </button>
          </Link>

          <Link href="/register">
            <button className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/30 hover:bg-white/10 transition cursor-pointer">
              Create Account
            </button>
          </Link>

        </div>
      </section>

      {/* FEATURES */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20">

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {[
            {
              title: "Smart Tracking",
              desc: "Easily track your income and expenses in real-time.",
              icon: "📊",
            },
            {
              title: "Analytics",
              desc: "Visualize spending patterns with charts and reports.",
              icon: "📈",
            },
            {
              title: "Secure",
              desc: "Your data is protected with secure authentication.",
              icon: "🔒",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:scale-[1.03] transition shadow-lg"
            >
              <div className="text-3xl">{item.icon}</div>
              <h3 className="text-xl font-semibold mt-4">{item.title}</h3>
              <p className="text-gray-300 mt-2 text-sm sm:text-base">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}