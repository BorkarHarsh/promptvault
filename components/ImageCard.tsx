type ImageCardProps = {
  title: string;
  image: string;
  category: string;
};

export default function ImageCard({
  title,
  image,
  category,
}: ImageCardProps) {
  return (
    <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-yellow-400/40 transition">

      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">

        <span className="text-yellow-400 text-sm">
          {category}
        </span>

        <h2 className="text-white text-lg font-semibold mt-2">
          {title}
        </h2>

        <button className="mt-4 w-full bg-yellow-400 text-black py-2 rounded-xl font-semibold">
          Get Prompt
        </button>

      </div>
    </div>
  );
}