import Link from "next/link";

export default function TheNewDeveloperCheckout() {
  return (
    <main className="min-h-screen bg-black text-white py-20 px-6">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">

        {/* Banner */}
        <div className="relative h-[320px] w-full">
          <img
            src="/images/banners/the-new-developer.png"
            alt="The New Developer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>

        <div className="p-10">

          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-red-500">
            Mobile Wallpaper Collection
          </p>

          <h1 className="mt-4 text-5xl font-black">
            The New Developer
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-400">
            Premium mobile wallpapers inspired by The New Developer.
            Designed for Android and iPhone devices with crisp high-quality visuals.
          </p>

          {/* Features */}
          <div className="mt-10 grid gap-4 md:grid-cols-2">

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              📱 Android Wallpapers
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              🍎 iPhone Wallpapers
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              🖼️ Portrait (9:16)
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              ✨ High Quality PNG
            </div>

          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-6 md:flex-row">

            <div>
              <p className="text-gray-400">Price</p>
              <h2 className="text-5xl font-black text-red-500">₹49</h2>
            </div>

            <Link
              href="/api/phonepe?product=developer"
              className="rounded-full bg-red-600 px-10 py-4 text-xl font-bold transition hover:bg-red-500"
            >
              Buy Now
            </Link>

          </div>

        </div>
      </div>
    </main>
  );
}

