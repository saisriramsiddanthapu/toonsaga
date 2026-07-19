import { getStory } from "@/lib/getStory";

import StoryHero from "@/components/story/StoryHero";
import StoryOverview from "@/components/story/StoryOverview";
import StoryCharacters from "@/components/story/StoryCharacters";
import StoryGallery from "@/components/story/StoryGallery";
import StoryWallpapers from "@/components/story/StoryWallpapers";
import MoreStories from "@/components/story/MoreStories";

export default function Page() {
  const story = getStory("anvaya");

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
            name: "Vayun",
            role: "Main Character",
            image: "/images/cast/vayun.png",
          },
          {
            name: "Kaara",
            role: "Main Character",
            image: "/images/cast/kaara.png",
          },
        ]}
      />

      <StoryGallery
        images={[
          "/images/backgrounds/anvaya.png",
          "/images/backgrounds/anvaya1.png",
          "/images/backgrounds/anv.png",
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