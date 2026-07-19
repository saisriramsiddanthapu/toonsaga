import Image from "next/image";
import Link from "next/link";

export default function ComingSoon() {
  return (
    <section
      id="coming-soon"
      className="relative overflow-hidden bg-black py-28"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-red-950/20 via-black to-black" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left */}

        <div>

          <p className="uppercase tracking-[6px] text-red-500">
            NEXT ORIGINAL
          </p>

          <h2 className="mt-5 text-5xl font-black text-white md:text-7xl">
            THE TOKYO
            <br />
            SHADOW
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            A lone warrior returns to futuristic Tokyo where every shadow
            hides a secret. Action, mystery and cinematic storytelling
            combine to create the biggest Toonsaga universe yet.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <div className="rounded-full border border-red-600 px-5 py-3 text-white">
              Action
            </div>

            <div className="rounded-full border border-red-600 px-5 py-3 text-white">
              Neo Noir
            </div>

            <div className="rounded-full border border-red-600 px-5 py-3 text-white">
              Japan
            </div>

          </div>

          <div className="mt-12 flex gap-4">

            <Link
              href="/stories/the-tokyo-shadow"
              className="rounded-full bg-red-600 px-8 py-4 font-semibold text-white transition hover:scale-105 hover:bg-red-500"
            >
              View Details
            </Link>

            <button className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black">
              Notify Me
            </button>

          </div>

        </div>

        {/* Right */}

        <div className="group relative mx-auto w-full max-w-md">

          <div className="absolute -inset-4 rounded-[40px] bg-red-600/20 blur-3xl transition duration-700 group-hover:bg-red-600/40" />

          <div className="relative overflow-hidden rounded-[32px] border border-red-600/30">

            <Image
              src="/images/banners/the-tokyo-shadow.png"
              alt="Tokyo Shadow"
              width={800}
              height={1200}
              className="transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8">

              <div className="mb-4 inline-block rounded-full bg-red-600 px-4 py-2 text-xs font-bold tracking-[3px] text-white animate-pulse">
                COMING SOON
              </div>

              <h3 className="text-4xl font-black text-white">
                Akirai Sekiryu
              </h3>

              <p className="mt-2 text-gray-300">
                The Shadow Has Awakened...
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}