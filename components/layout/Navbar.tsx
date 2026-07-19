"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Link href="/" className="text-4xl font-black tracking-wide">
          <span className="text-red-600">TOON</span>
          <span className="text-white">SAGA</span>
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">

          <Link href="/#stories" className="text-gray-300 hover:text-red-500 transition">
            Stories
          </Link>

          <Link href="/#wallpapers" className="text-gray-300 hover:text-red-500 transition">
            Wallpapers
          </Link>

          <Link href="/#coming-soon" className="text-gray-300 hover:text-red-500 transition">
            Coming Soon
          </Link>

          <Link href="/#creator" className="text-gray-300 hover:text-red-500 transition">
            Creator
          </Link>

        </nav>

        <Link
          href="/#stories"
          className="hidden rounded-full bg-red-600 px-7 py-3 font-semibold text-white transition hover:scale-105 hover:bg-red-500 lg:block"
        >
          Explore
        </Link>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-3xl text-white lg:hidden"
        >
          ☰
        </button>

      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-black/95 backdrop-blur-xl lg:hidden">

          <nav className="flex flex-col p-6">

            <Link href="/#stories" onClick={() => setMobileOpen(false)} className="py-4 text-gray-300">
              Stories
            </Link>

            <Link href="/#wallpapers" onClick={() => setMobileOpen(false)} className="py-4 text-gray-300">
              Wallpapers
            </Link>

            <Link href="/#coming-soon" onClick={() => setMobileOpen(false)} className="py-4 text-gray-300">
              Coming Soon
            </Link>

            <Link href="/#creator" onClick={() => setMobileOpen(false)} className="py-4 text-gray-300">
              Creator
            </Link>

          </nav>

        </div>
      )}
    </header>
  );
}