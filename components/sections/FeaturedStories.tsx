import StoryCard from "@/components/ui/StoryCard";
import { stories } from "@/data/stories";
import Link from "next/link";

export default function FeaturedStories() {
  return (
    <section
      id="stories"
      className="relative bg-gradient-to-b from-black via-zinc-950 to-black py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">

          <div>

            <p className="mb-4 uppercase tracking-[6px] text-red-500">
              TOONSAGA ORIGINALS
            </p>

            <h2 className="text-5xl font-black text-white md:text-6xl">
              Featured Stories
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-400">
              Explore original cinematic universes created by Toonsaga.
              Every story is handcrafted with emotions, stunning visuals
              and immersive storytelling.
            </p>

          </div>

          <Link
            href="/stories"
            className="w-fit rounded-full border border-red-600 px-7 py-3 font-semibold text-white transition duration-300 hover:bg-red-600 hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]"
          >
            View All Stories →
          </Link>

        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {stories.map((story) => (
            <StoryCard
              key={story.slug}
              title={story.title}
              subtitle={story.subtitle}
              image={story.poster}
              href={`/stories/${story.slug}`}
              comingSoon={story.status === "Coming Soon"}
            />
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-20 rounded-3xl border border-white/10 bg-gradient-to-r from-red-950/30 via-zinc-900 to-black p-10 text-center">

          <p className="uppercase tracking-[5px] text-red-500">
            MORE STORIES ARE COMING
          </p>

          <h3 className="mt-4 text-4xl font-black text-white">
            New Cinematic Universes Every Month
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-gray-400">
            Romance, Drama, Fantasy, Action and many more original
            Toonsaga stories are currently in production.
          </p>

          <Link
            href="/stories"
            className="mt-8 inline-flex rounded-full bg-red-600 px-8 py-4 font-semibold text-white transition duration-300 hover:scale-105 hover:bg-red-500"
          >
            Explore Collection
          </Link>

        </div>

      </div>
    </section>
  );
}