import StoryCard from "@/components/ui/StoryCard";
import { stories } from "@/data/stories";

export default function MoreStories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="mb-12 text-4xl font-black text-white">
        More Stories
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
    </section>
  );
}