import ImageCard from "./ImageCard";
type ImageType = {
  id: string;
  title: string;
  imageUrl: string;
  category: string;

  chatgptPrompt: string;
  geminiPrompt: string;
  midjourneyPrompt: string;
};

// const images = [
//   {
//     title: "Cyberpunk Street",
//     image:
//       "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200",
//     category: "Concept Art",

//     prompts: {
//       chatgpt:
//         "Create a cinematic cyberpunk street with neon signs, rainy atmosphere, futuristic city lights, ultra realistic, volumetric lighting, detailed reflections, 8k quality.",

//       gemini:
//         "Generate a futuristic cyberpunk city street at night with glowing neon advertisements, wet reflective roads, realistic atmosphere, cinematic composition.",

//       midjourney:
//         "cyberpunk street, neon lights, rainy city, futuristic atmosphere, cinematic lighting, ultra realistic --ar 16:9 --v 6",
//     },
//   },

//   {
//     title: "Mountain Landscape",
//     image:
//       "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200",
//     category: "Landscape",

//     prompts: {
//       chatgpt:
//         "Generate an epic mountain landscape during golden hour with dramatic clouds, ultra realistic nature photography, detailed textures, cinematic composition.",

//       gemini:
//         "Create a realistic mountain landscape with golden sunlight, cinematic clouds, natural colors, and highly detailed environment.",

//       midjourney:
//         "epic mountain landscape, golden hour, cinematic clouds, ultra realistic nature photography --ar 16:9 --v 6",
//     },
//   },

//   {
//     title: "Futuristic Portrait",
//     image:
//       "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200",
//     category: "Portrait",

//     prompts: {
//       chatgpt:
//         "Create a futuristic female portrait with cybernetic details, glowing neon accents, cinematic lighting, hyper realistic skin texture, sci-fi atmosphere.",

//       gemini:
//         "Generate a futuristic cyberpunk portrait with glowing elements, cinematic lighting, realistic facial features, and advanced sci-fi aesthetics.",

//       midjourney:
//         "futuristic portrait, cybernetic woman, glowing neon details, cinematic lighting, hyper realistic --ar 2:3 --v 6",
//     },
//   },
// ];

type GalleryProps = {
  images: ImageType[];

  onSelect: (image: {
    title: string;
    image: string;
    category: string;

    prompts: {
      chatgpt: string;
      gemini: string;
      midjourney: string;
    };
  }) => void;
};

export default function Gallery({
  images,
  onSelect,
}: GalleryProps) {
  return (
    <section className="px-8 py-20 bg-black">

      <div className="flex items-center justify-between mb-10">

        <h2 className="text-4xl font-bold text-white">
          Featured Images
        </h2>

        <p className="text-gray-400">
          Trending AI prompt inspirations
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {images.map((img, index) => (
          <div key={index} onClick={() =>
  onSelect({
    title: img.title,
    image: img.imageUrl,
    category: img.category,

    prompts: {
      chatgpt: img.chatgptPrompt,
      gemini: img.geminiPrompt,
      midjourney: img.midjourneyPrompt,
    },
  })
}>
            <ImageCard
              title={img.title}
              image={img.imageUrl}
              category={img.category}
            />
          </div>
        ))}

      </div>

    </section>
  );
}