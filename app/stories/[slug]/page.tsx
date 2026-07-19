import { notFound } from "next/navigation";
import { stories } from "@/data/stories";

import StoryHero from "@/components/story/StoryHero";
import StoryOverview from "@/components/story/StoryOverview";
import StoryParts from "@/components/story/StoryParts";
import StorySidebar from "@/components/story/StorySidebar";
import RelatedStories from "@/components/story/RelatedStories";

type Props = {
  params: {
    slug: string;
  };
};

export default function StoryPage({ params }: Props) {
  const story = stories.find((s) => s.slug === params.slug);

  if (!story) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black pt-20 text-white">

      <StoryHero
        title={story.title}
        subtitle={story.description}
        banner={story.banner}
        genre={story.genre}
        status={story.status}
        instagramProfile={story.instagramProfile}
        episodeOne={story.episodeOne}
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-3">

        <div className="lg:col-span-2">

          <StoryOverview
            overview={story.overview}
            universe={story.universe}
            genre={story.genre}
            status={story.status}
          />

          <StoryParts slug={story.slug} />

        </div>

        <div>

          <div className="sticky top-28">

            <StorySidebar
              status={story.status}
            />

          </div>

        </div>

      </section>

      <RelatedStories
        currentSlug={story.slug}
      />

    </main>
  );
}