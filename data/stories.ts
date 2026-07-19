export interface Story {
  slug: string;
  title: string;
  heroTitle: string;
  subtitle: string;
  banner: string;
  poster: string;
  description: string;
  overview: string;
  genre: string;
  universe: string;
  status: "Released" | "Coming Soon";
  instagramProfile: string;
  episodeOne: string;
}

export const stories: Story[] = [

  {
    slug: "the-new-developer",

    title: "The New Developer",

    instagramProfile: "https://www.instagram.com/toon.saga174?igsh=ajhydzJqdnVzZHZo",
  episodeOne: "https://www.instagram.com/reel/DZT8h4URqGC/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",

    heroTitle: "THE NEW\nDEVELOPER",

    subtitle: "Destiny. Love. Fallen.",

    banner: "/images/banners/the-new-developer.png",

    poster: "/images/stories/the-new-developer.png",

    description:
      "A journey of ambition, coding, failures and success. Follow a young developer as he transforms dreams into reality.",

    overview:
      "Ram and Sarika begin as classmates. Ram silently falls in love but never confesses. Years later, fate reunites them in the same office, where their story truly begins.",

    genre: "Love",

    universe: "Modern",

    status: "Released",
  },

  {
    slug: "the-new-couple",

    title: "The New Couple",

    instagramProfile: "https://www.instagram.com/toon.saga174?igsh=ajhydzJqdnVzZHZo",
  episodeOne: "https://www.instagram.com/reel/DaP0vZJxvAZ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",

    heroTitle: "THE NEW\nCOUPLE",

    subtitle: "A Timeless Couple's Love.",

    banner: "/images/banners/the-new-couple.png",

    poster: "/images/stories/the-new-couple.png",

    description:
      "A heartfelt journey of two souls finding each other through unforgettable moments and destiny.",

    overview:
      "A heartwarming journey through Ram and Sarika's married life, filled with love, laughter, challenges, and the joy of welcoming their baby into the world.",
    genre: "Romance",

    universe: "Love Story",

    status: "Released",
  },

  {
    slug: "anvaya",

    title: "Anvaya",

    instagramProfile: "https://www.instagram.com/toon.saga174?igsh=ajhydzJqdnVzZHZo",
  episodeOne: "https://www.instagram.com/reel/DaZh5l-xIkS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",

    heroTitle: "ANVAYA",

    subtitle: "A Mythological Adventure.",

    banner: "/images/banners/anvaya.png",

    poster: "/images/stories/anvaya.png",

    description:
      "An epic cinematic universe inspired by mythology and ancient legends.",

    overview:
      "An epic adventure exploring the hidden connection between the Asuras, Lord Hanuman, and the Ramayana, revealing an ancient destiny that spans generations.",
    genre: "Mythology",

    universe: "Fantasy",

    status: "Released",
  },

  {
  slug: "the-tokyo-shadow",

  title: "The Tokyo Shadow",

  instagramProfile:
    "https://www.instagram.com/toon.saga174?igsh=ajhydzJqdnVzZHZo",

  episodeOne: "",

  heroTitle: "THE TOKYO\nSHADOW",

  subtitle: "Coming Soon",

  banner: "/images/banners/the-tokyo-shadow.png",

  poster: "/images/stories/the-tokyo-shadow.png",

  description:
    "A mysterious warrior returns to a city ruled by corruption.",

  overview:
    "After losing his family in childhood, a lone samurai rises from the shadows of Tokyo, seeking justice, revenge, and the truth behind his past.",

  genre: "Action",

  universe: "Tokyo",

  status: "Coming Soon",
},
];