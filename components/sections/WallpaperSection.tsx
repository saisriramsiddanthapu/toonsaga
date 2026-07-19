import Image from "next/image";
import Link from "next/link";

const wallpapers = [
  {
    title: "The New Developer",
    image: "/images/banners/the-new-developer.png",
    price: "₹49",
    resolution: "4K UHD",
    buyLink: "/checkout/the-new-developer",
  },
  {
    title: "The New Couple",
    image: "/images/stories/the-new-couple.png",
    price: "₹49",
    resolution: "4K UHD",
    buyLink: "/checkout/the-new-couple",
  },
  {
    title: "Anvaya",
    image: "/images/stories/anvaya.png",
    price: "₹49",
    resolution: "4K UHD",
    buyLink: "#",
  },
];

export default function WallpaperSection() {
  return (
    <section
      id="wallpapers"
      className="bg-gradient-to-b from-zinc-950 via-black to-black py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="uppercase tracking-[6px] text-red-500">
            PREMIUM COLLECTION
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Cinematic Wallpapers
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
            Download ultra-HD wallpapers inspired by every Toonsaga universe.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {wallpapers.map((wallpaper) => (
            <div
              key={wallpaper.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 transition-all duration-500 hover:-translate-y-3 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,38,38,0.35)]"
            >
              <div className="relative aspect-[9/16] overflow-hidden">

                <Image
                  src={wallpaper.image}
                  alt={wallpaper.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full bg-red-600 px-4 py-2 text-xs font-bold tracking-[2px] text-white">
                  {wallpaper.resolution}
                </div>

                <div className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-bold text-black">
                  {wallpaper.price}
                </div>

                <div className="absolute bottom-8 left-8">

                  <h3 className="text-3xl font-black text-white">
                    {wallpaper.title}
                  </h3>

                  <p className="mt-2 text-gray-300">
                    Mobile Wallpapers
                  </p>

                  <div className="mt-6">

  <Link
    href={wallpaper.buyLink}
    className="inline-flex w-full items-center justify-center rounded-full bg-red-600 px-6 py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-red-500"
  >
    Buy Now
  </Link>

</div>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}