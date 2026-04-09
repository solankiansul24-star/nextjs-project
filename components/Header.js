"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-neutral-800 bg-black">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <Link href="/" className="text-xl font-bold">
          VideoCard
        </Link>

        <nav className="flex gap-6 text-sm text-gray-300">

          <Link href="/cards" className="hover:text-white">
            Browse Cards
          </Link>

          <Link href="/pricing" className="hover:text-white">
            Pricing
          </Link>

          <Link
            href="/login"
            className="bg-white text-black px-4 py-2 rounded-lg"
          >
            Login
          </Link>

        </nav>
      </div>
    </header>
  );
}