import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(140,0,0,0.22),transparent_70%)]" />

      {/* Red Blur */}
      <div className="absolute -top-52 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-red-700/10 blur-[180px]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 flex max-w-6xl flex-col items-center px-8 text-center">
        <p className="mb-8 text-sm font-semibold uppercase tracking-[14px] text-red-500">
          Cinematic Universe
        </p>

        <h1 className="text-7xl font-black leading-none md:text-[10rem]">
          TOONSAGA
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-9 text-gray-400 md:text-2xl">
          Where Stories Become Memories.
        </p>

        <div className="mt-14 flex flex-wrap justify-center gap-6">
          <Link
            href="#stories"
            className="rounded-full bg-white px-10 py-5 text-lg font-bold text-black transition duration-300 hover:scale-105"
          >
            Explore Stories
          </Link>

          <Link
            href="#wallpapers"
            className="rounded-full border border-red-800 bg-black/20 px-10 py-5 text-lg font-semibold transition duration-300 hover:border-red-500 hover:bg-red-600"
          >
            Premium Wallpapers
          </Link>
        </div>

        <div className="mt-24 flex gap-12 text-center">
          <div>
            <h2 className="text-4xl font-black text-red-500">∞</h2>
            <p className="text-gray-500">Sagas</p>
          </div>

          <div>
            <h2 className="text-4xl font-black text-red-500">100+</h2>
            <p className="text-gray-500">Visuals</p>
          </div>

          <div>
            <h2 className="text-4xl font-black text-red-500">2026</h2>
            <p className="text-gray-500">Started</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 h-40 w-full bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}