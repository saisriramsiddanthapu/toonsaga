import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}

          <div>

            <h2 className="text-4xl font-black">
              <span className="text-red-600">TOON</span>
              <span className="text-white">SAGA</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-400">
              Original cinematic stories crafted with emotion,
              creativity and immersive visual storytelling.
            </p>

          </div>

          {/* Stories */}

          <div>

            <h3 className="mb-5 text-xl font-bold text-white">
              Stories
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <Link
                  href="/stories/the-new-developer"
                  className="transition hover:text-red-500"
                >
                  The New Developer
                </Link>
              </li>

              <li>
                <Link
                  href="/stories/the-new-couple"
                  className="transition hover:text-red-500"
                >
                  The New Couple
                </Link>
              </li>

              <li>
                <Link
                  href="/stories/anvaya"
                  className="transition hover:text-red-500"
                >
                  Anvaya
                </Link>
              </li>

              <li>
                <Link
                  href="/stories/the-tokyo-shadow"
                  className="transition hover:text-red-500"
                >
                  Tokyo Shadow
                </Link>
              </li>

            </ul>

          </div>

          {/* Explore */}

          <div>

            <h3 className="mb-5 text-xl font-bold text-white">
              Explore
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <Link
                  href="/#wallpapers"
                  className="transition hover:text-red-500"
                >
                  Wallpapers
                </Link>
              </li>

              <li>
                <Link
                  href="/#coming-soon"
                  className="transition hover:text-red-500"
                >
                  Coming Soon
                </Link>
              </li>

              <li>
                <Link
                  href="/#creator"
                  className="transition hover:text-red-500"
                >
                  Creator
                </Link>
              </li>

            </ul>

          </div>

          {/* Connect */}

          <div>

            <h3 className="mb-5 text-xl font-bold text-white">
              Connect
            </h3>

            <div className="flex flex-wrap gap-3">

              <Link
                href="https://instagram.com"
                target="_blank"
                className="rounded-full border border-white/20 px-5 py-2 text-white transition hover:border-red-600 hover:bg-red-600"
              >
                Instagram
              </Link>

              <Link
                href="https://github.com"
                target="_blank"
                className="rounded-full border border-white/20 px-5 py-2 text-white transition hover:border-red-600 hover:bg-red-600"
              >
                GitHub
              </Link>

              <Link
                href="https://linkedin.com"
                target="_blank"
                className="rounded-full border border-white/20 px-5 py-2 text-white transition hover:border-red-600 hover:bg-red-600"
              >
                LinkedIn
              </Link>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-gray-500 md:flex-row">

          <p>
            © {year} TOONSAGA. Crafted by Sai Sri Ram.
          </p>

          <Link
            href="/"
            className="rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:scale-105 hover:bg-red-500"
          >
            Back to Top ↑
          </Link>

        </div>

      </div>
    </footer>
  );
}