import { getStory } from "@/lib/getStory";

import StoryHero from "@/components/story/StoryHero";
import StoryOverview from "@/components/story/StoryOverview";
import StoryCharacters from "@/components/story/StoryCharacters";
import StoryGallery from "@/components/story/StoryGallery";
import StoryWallpapers from "@/components/story/StoryWallpapers";
import MoreStories from "@/components/story/MoreStories";

export default function Page() {
  const story = getStory("the-new-couple");

  if (!story) return null;

  return (
    <>
      <StoryHero
  title={story.heroTitle}
  subtitle={story.subtitle}
  banner={story.banner}
  genre={story.genre}
  status={story.status}
  instagramProfile={story.instagramProfile}
  episodeOne={story.episodeOne}
/>

      <StoryOverview
        title={story.title}
        overview={story.overview}
        genre={story.genre}
        universe={story.universe}
        status={story.status}
      />

      <StoryCharacters
        characters={[
          {
            name: "Ram",
            role: "Hero",
            image: "/images/cast/ram.png",
          },
          {
            name: "Sarika",
            role: "Heroine",
            image: "/images/cast/sarika.png",
          },
        ]}
      />

      <StoryGallery
        images={[
          "/images/backgrounds/newcoup1.png",
          story.banner,
          "/images/backgrounds/newcoup2.png",
        ]}
      />

      <StoryWallpapers
        wallpapers={[
          {
            title: story.title,
            image: story.poster,
          },
        ]}
      />

      <MoreStories stories={[]} />
    </>
  );
}