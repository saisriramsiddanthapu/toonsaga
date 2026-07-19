import Image from "next/image";

type StoryGalleryProps = {
  images: string[];
};

export default function StoryGallery({
  images,
}: StoryGalleryProps) {
  return (
    <section
      id="gallery"
      className="bg-black py-32 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-sm uppercase tracking-[8px] text-red-500">
          Gallery
        </p>

        <h2 className="mt-5 text-5xl font-black">
          Cinematic Moments
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-video overflow-hidden rounded-3xl"
            >
              <Image
                src={image}
                alt={`Gallery ${index + 1}`}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 transition duration-300 group-hover:opacity-30" />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}