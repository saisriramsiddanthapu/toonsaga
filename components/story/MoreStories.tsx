import StoryCard from "@/components/ui/StoryCard";

type Story = {
  title: string;
  subtitle: string;
  image: string;
  href: string;
  comingSoon?: boolean;
};

type MoreStoriesProps = {
  stories: Story[];
};

export default function MoreStories({
  stories,
}: MoreStoriesProps) {
  return (
    <section className="bg-black py-32 text-white">

      <div className="mx-auto max-w-7xl px-6">

        <p className="text-sm uppercase tracking-[8px] text-red-500">
          Continue Watching
        </p>

        <h2 className="mt-5 text-5xl font-black">
          More Stories
        </h2>

        <div className="mt-16 grid gap-10 md:grid-cols-2 xl:grid-cols-4">

          {stories.map((story) => (
            <StoryCard
              key={story.title}
              title={story.title}
              subtitle={story.subtitle}
              image={story.image}
              href={story.href}
              comingSoon={story.comingSoon}
            />
          ))}

        </div>

      </div>

    </section>
  );
}