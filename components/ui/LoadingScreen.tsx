"use client";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      <div className="text-center">

        <h1 className="text-6xl font-black tracking-tight md:text-8xl">
          <span className="text-white">TOON</span>
          <span className="text-red-600">SAGA</span>
        </h1>

        <p className="mt-5 text-gray-400 tracking-[0.3em] uppercase text-sm">
          Loading Universe...
        </p>

        <div className="mt-8 h-1 w-64 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-full animate-[loading_1.8s_linear_forwards] bg-red-600" />
        </div>

      </div>
    </div>
  );
}