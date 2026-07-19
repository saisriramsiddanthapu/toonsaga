import { storyParts } from "@/data/storyParts";

type Props = {
  slug: string;
};

export default function StoryParts({ slug }: Props) {
  const parts = storyParts[slug] || [];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">

      <h2 className="mb-10 text-4xl font-black">
        Story Parts
      </h2>

      <div className="grid gap-6">

        {parts.map((part) => (
          <div
            key={part.part}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-red-600 hover:bg-white/10"
          >
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">

              <div>
                <h3 className="text-2xl font-bold">
                  Part {part.part} • {part.title}
                </h3>

                <p className="mt-2 text-gray-400">
                  {part.duration}
                </p>
              </div>

              <span
                className={`rounded-full px-5 py-2 text-sm font-bold ${
                  part.status === "Available"
                    ? "bg-green-600"
                    : "bg-red-600"
                }`}
              >
                {part.status}
              </span>

            </div>
          </div>
        ))}

      </div>

    </section>
  );
}