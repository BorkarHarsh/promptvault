import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  await prisma.image.createMany({
    data: [
      {
        title: "Cyberpunk Street",
        imageUrl:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200",

        category: "Concept Art",

        chatgptPrompt:
          "Create a cinematic cyberpunk street with neon signs, rainy atmosphere, futuristic city lights, ultra realistic, volumetric lighting, detailed reflections, 8k quality.",

        geminiPrompt:
          "Generate a futuristic cyberpunk city street at night with glowing neon advertisements, wet reflective roads, realistic atmosphere, cinematic composition.",

        midjourneyPrompt:
          "cyberpunk street, neon lights, rainy city, futuristic atmosphere, cinematic lighting, ultra realistic --ar 16:9 --v 6",
      },

      {
        title: "Mountain Landscape",

        imageUrl:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200",

        category: "Landscape",

        chatgptPrompt:
          "Generate an epic mountain landscape during golden hour with dramatic clouds, ultra realistic nature photography, detailed textures, cinematic composition.",

        geminiPrompt:
          "Create a realistic mountain landscape with golden sunlight, cinematic clouds, natural colors, and highly detailed environment.",

        midjourneyPrompt:
          "epic mountain landscape, golden hour, cinematic clouds, ultra realistic nature photography --ar 16:9 --v 6",
      },

      {
        title: "Futuristic Portrait",

        imageUrl:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200",

        category: "Portrait",

        chatgptPrompt:
          "Create a futuristic female portrait with cybernetic details, glowing neon accents, cinematic lighting, hyper realistic skin texture, sci-fi atmosphere.",

        geminiPrompt:
          "Generate a futuristic cyberpunk portrait with glowing elements, cinematic lighting, realistic facial features, and advanced sci-fi aesthetics.",

        midjourneyPrompt:
          "futuristic portrait, cybernetic woman, glowing neon details, cinematic lighting, hyper realistic --ar 2:3 --v 6",
      },
    ],
  });

  console.log("Database seeded successfully.");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });