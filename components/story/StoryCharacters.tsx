import Image from "next/image";

type Character = {
  name: string;
  role: string;
  image: string;
};

type StoryCharactersProps = {
  characters: Character[];
};

export default function StoryCharacters({
  characters,
}: StoryCharactersProps) {
  return (
    <section
      id="characters"
      className="relative overflow-hidden bg-[#050505] py-32 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-sm uppercase tracking-[8px] text-red-500">
          Cast
        </p>

        <h2 className="mt-5 text-5xl font-black">
          Main Characters
        </h2>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {characters.map((character) => (
            <div
              key={character.name}
              className="overflow-hidden rounded-3xl border border-red-900/30 bg-white/5 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-red-500"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={character.image}
                  alt={character.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {character.name}
                </h3>

                <p className="mt-2 text-gray-400">
                  {character.role}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}