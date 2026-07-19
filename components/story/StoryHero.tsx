import Image from "next/image";

type Props = {
  title: string;
  subtitle: string;
  banner: string;
  genre: string;
  status: string;
  instagramProfile: string;
  episodeOne: string;
};

export default function StoryHero({
  title,
  subtitle,
  banner,
  genre,
  status,
  instagramProfile,
  episodeOne,
}: Props) {
  return (
    <section className="relative h-[90vh] overflow-hidden">
      <Image
        src={banner}
        alt={title}
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="max-w-2xl">

            <div className="mb-6 flex gap-3">
              <span className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold">
                {genre}
              </span>

              <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm">
                {status}
              </span>
            </div>

            <h1 className="text-5xl font-black text-white md:text-7xl">
              {title}
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-300">
              {subtitle}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
  href={instagramProfile}
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full bg-red-600 px-8 py-4 font-bold text-white transition hover:bg-red-500"
>
  ▶ Explore
</a>

              {episodeOne && (
                <a
                  href={episodeOne}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/30 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-lg transition hover:bg-white/20"
                >
                  Episode 1
                </a>
              )}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}