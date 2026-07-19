type Props = {
  overview: string;
  universe: string;
  genre: string;
  status: string;
};

export default function StoryOverview({
  overview,
  universe,
  genre,
  status,
}: Props) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">

      <div className="grid gap-10 lg:grid-cols-3">

        <div className="lg:col-span-2">

          <h2 className="mb-6 text-4xl font-black">
            Story Overview
          </h2>

          <p className="text-lg leading-9 text-gray-300">
            {overview}
          </p>

        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

          <div className="space-y-8">

            <div>
              <p className="text-gray-500">Universe</p>
              <h3 className="mt-2 text-xl font-bold">{universe}</h3>
            </div>

            <div>
              <p className="text-gray-500">Genre</p>
              <h3 className="mt-2 text-xl font-bold">{genre}</h3>
            </div>

            <div>
              <p className="text-gray-500">Status</p>
              <h3 className="mt-2 text-xl font-bold text-red-500">
                {status}
              </h3>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}