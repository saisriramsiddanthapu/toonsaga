"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroCarousel() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black pt-28 pb-20">

      {/* ================= Background Image ================= */}
      {/* CHANGE ONLY THIS IMAGE PATH */}
      <Image
  src="/images/banners/background.png"
  alt="Background"
  fill
  priority
  className="object-cover object-center opacity-25"
/>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/82 -z-10" />

      {/* Red Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.18),transparent_60%)] -z-10" />

      {/* Left Glow */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[160px] -z-10" />

      {/* Right Glow */}
      <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-red-700/10 blur-[180px] -z-10" />

      {/* ================= Content ================= */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 text-center">

        {/* Badge */}
        <span className="mb-6 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.45em] text-red-500">
          TOONSAGA ORIGINALS
        </span>

        {/* Title */}
        <h1 className="text-6xl font-black leading-none tracking-tight text-white md:text-8xl lg:text-[8rem]">
          TOON<span className="text-red-600">SAGA</span>
        </h1>

        {/* Subtitle */}
        <h2 className="mt-6 text-3xl font-bold text-white md:text-5xl">
          Stories Beyond Imagination
        </h2>

        {/* Description */}
        <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300 md:text-xl">
          Dive into original cinematic stories filled with romance,
          mythology, adventure and action. Every universe is crafted
          to be experienced, not just watched.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-5">

          <Link
            href="/#stories"
            className="rounded-full bg-red-600 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-red-500"
          >
            Explore Stories
          </Link>

          <a
            href="https://www.instagram.com/toon.saga174?igsh=ajhydzJqdnVzZHZo"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 bg-white/5 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:border-red-500 hover:bg-red-600"
          >
            Instagram
          </a>

        </div>

        {/* Stats */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-16 md:gap-24">

          <div className="text-center">
            <h3 className="text-5xl font-black text-white">4</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-gray-400">
              Universes
            </p>
          </div>

          <div className="hidden h-12 w-px bg-white/20 md:block" />

          <div className="text-center">
            <h3 className="text-5xl font-black text-white">100+</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-gray-400">
              Visuals
            </p>
          </div>

          <div className="hidden h-12 w-px bg-white/20 md:block" />

          <div className="text-center">
            <h3 className="text-5xl font-black text-white">∞</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-gray-400">
              Stories Ahead
            </p>
          </div>

        </div>

        {/* Scroll */}
        <div className="mt-20 animate-bounce text-3xl text-gray-500">
          ↓
        </div>

      </div>
    </section>
  );
}