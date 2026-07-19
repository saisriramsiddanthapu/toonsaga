import Image from "next/image";
import Link from "next/link";

export default function CreatorSection() {
  return (
    <section
      id="creator"
      className="bg-gradient-to-b from-black via-zinc-950 to-black py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left */}

        <div className="relative mx-auto">

          <div className="absolute -inset-4 rounded-full bg-red-600/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-full border-4 border-red-600/30">

            <Image
              src="/images/profile.png"
              alt="Sai Sri Ram"
              width={420}
              height={420}
              className="transition duration-700 hover:scale-105"
            />

          </div>

        </div>

        {/* Right */}

        <div>

          <p className="uppercase tracking-[6px] text-red-500">
            CREATOR
          </p>

          <h2 className="mt-5 text-5xl font-black text-white">
            Sai Sri Ram
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            Passionate storyteller, developer and visual creator building
            original cinematic universes through Toonsaga. Every frame,
            character and story is crafted to deliver an immersive experience.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6 text-center">
              <h3 className="text-4xl font-black text-red-500">4+</h3>
              <p className="mt-2 text-gray-400">Stories</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6 text-center">
              <h3 className="text-4xl font-black text-red-500">100+</h3>
              <p className="mt-2 text-gray-400">Visuals</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6 text-center">
              <h3 className="text-4xl font-black text-red-500">7K+</h3>
              <p className="mt-2 text-gray-400">Community</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6 text-center">
              <h3 className="text-4xl font-black text-red-500">∞</h3>
              <p className="mt-2 text-gray-400">Ideas</p>
            </div>

          </div>

          <div className="mt-12 flex flex-wrap gap-4">

            <Link
              href="https://www.instagram.com/toon.saga174?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              className="rounded-full bg-red-600 px-8 py-4 font-semibold text-white transition hover:scale-105 hover:bg-red-500"
            >
              Instagram
            </Link>


            <Link
              href="https://www.linkedin.com/in/sai-sri-ram-siddanthapu-0962a1255/"
              target="_blank"
              className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
            >
              LinkedIn
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}