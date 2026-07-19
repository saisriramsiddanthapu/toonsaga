export const storyParts: Record<
  string,
  {
    part: number;
    title: string;
    duration: string;
    status: string;
  }[]
> = {
  "the-new-developer": [
    { part: 1, title: "The Beginning", duration: "2 min", status: "Available" },
    { part: 2, title: "New Challenges", duration: "3 min", status: "Available" },
    { part: 3, title: "Dream Company", duration: "3 min", status: "Coming Soon" },
  ],

  "the-new-couple": [
    { part: 1, title: "First Meet", duration: "2 min", status: "Available" },
    { part: 2, title: "Feelings", duration: "3 min", status: "Available" },
    { part: 3, title: "Forever", duration: "3 min", status: "Coming Soon" },
  ],

  anvaya: [
    { part: 1, title: "Destiny", duration: "2 min", status: "Coming Soon" },
  ],

  "the-tokyo-shadow": [
    { part: 1, title: "The Blood", duration: "4 min", status: "Coming Soon" },
  ],
};