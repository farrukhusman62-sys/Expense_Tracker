"use client"
export default function footer () {
    return (
<footer className="mt-24 text-center py-6 text-gray-400">
        © {new Date().getFullYear()} ExpenseTracker. All rights reserved.
      </footer>
    )
}