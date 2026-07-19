import Image from "next/image";

type Wallpaper = {
  title: string;
  image: string;
};

type StoryWallpapersProps = {
  wallpapers: Wallpaper[];
};

export default function StoryWallpapers({
  wallpapers,
}: StoryWallpapersProps) {
  return (
    <section
      id="wallpapers"
      className="relative bg-[#050505] py-32 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-sm uppercase tracking-[8px] text-red-500">
          Downloads
        </p>

        <h2 className="mt-5 text-5xl font-black">
          Premium Wallpapers
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {wallpapers.map((wallpaper) => (
            <div
              key={wallpaper.title}
              className="overflow-hidden rounded-3xl border border-red-900/30 bg-white/5 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-red-500"
            >
              <div className="relative aspect-[9/16]">
                <Image
                  src={wallpaper.image}
                  alt={wallpaper.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex items-center justify-between p-6">

                <div>
                  <h3 className="text-xl font-bold">
                    {wallpaper.title}
                  </h3>

                  <p className="text-gray-400">
                    4K Mobile Wallpaper
                  </p>
                </div>

                <button className="rounded-full bg-white px-5 py-3 font-semibold text-black transition hover:scale-105">
                  Download
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}