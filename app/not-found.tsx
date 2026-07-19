import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black" />

      {/* Red Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[160px]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">

        <h1 className="text-[140px] font-black leading-none text-red-600 md:text-[220px]">
          404
        </h1>

        <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
          Story Not Found
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-400">
          Looks like this universe doesn't exist yet.
          Return to Toonsaga and continue exploring our stories.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">

          <Link
            href="/"
            className="rounded-full bg-red-600 px-8 py-4 font-semibold text-white transition hover:bg-red-500"
          >
            Back to Home
          </Link>

          <Link
            href="/#stories"
            className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-red-500 hover:bg-white/10"
          >
            Explore Stories
          </Link>

        </div>

      </div>
    </main>
  );
}