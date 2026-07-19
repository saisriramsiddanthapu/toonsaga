import Link from "next/link";
import Image from "next/image";
import { stories } from "@/data/stories";

type Props = {
  currentSlug: string;
};

export default function RelatedStories({ currentSlug }: Props) {
  const related = stories.filter((story) => story.slug !== currentSlug);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">

      <h2 className="mb-10 text-4xl font-black">
        More Stories
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

        {related.map((story) => (
          <Link
            key={story.slug}
            href={`/stories/${story.slug}`}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:border-red-600"
          >
            <div className="relative h-80">

              <Image
                src={story.poster}
                alt={story.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />

            </div>

            <div className="p-6">

              <h3 className="text-2xl font-bold">
                {story.title}
              </h3>

              <p className="mt-3 line-clamp-2 text-gray-400">
                {story.description}
              </p>

            </div>

          </Link>
        ))}

      </div>

    </section>
  );
}