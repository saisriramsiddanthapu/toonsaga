import Link from "next/link";
import Image from "next/image";

interface StoryCardProps {
  title: string;
  subtitle: string;
  image: string;
  href: string;
  comingSoon?: boolean;
}

export default function StoryCard({
  title,
  subtitle,
  image,
  href,
  comingSoon = false,
}: StoryCardProps) {
  return (
    <Link href={href} className="block">
      <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 transition-all duration-500 hover:-translate-y-3 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,38,38,0.35)]">

        <div className="relative aspect-[2/3] overflow-hidden">

          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 25vw"
            className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-black/25" />

          {comingSoon && (
            <div className="absolute right-5 top-5 rounded-full bg-red-600 px-4 py-2 text-xs font-bold tracking-[2px] text-white shadow-lg animate-pulse">
              COMING SOON
            </div>
          )}

          <div className="absolute left-0 bottom-0 w-full p-7 transition-all duration-500 group-hover:bottom-5">

            <p className="text-xs uppercase tracking-[4px] text-red-500">
              TOONSAGA ORIGINAL
            </p>

            <h3 className="mt-3 text-3xl font-black text-white transition duration-300 group-hover:text-red-400">
              {title}
            </h3>

            <p className="mt-2 text-sm text-gray-300">
              {subtitle}
            </p>

            <div className="mt-6 translate-y-8 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">

              <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M6 4.5v7l5-3.5-5-3.5z" />
                </svg>

                Explore Story

              </span>

            </div>

          </div>

          <div className="absolute inset-0 rounded-3xl ring-1 ring-white/0 transition duration-500 group-hover:ring-red-500/70" />

        </div>

      </article>
    </Link>
  );
}