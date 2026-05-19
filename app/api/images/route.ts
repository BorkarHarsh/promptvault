import { prisma } from "@/lib/prisma";

export async function GET() {

  try {

    const images = await prisma.image.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json(images);

  } catch (error) {

    console.error(error);

    return Response.json(
      { error: "Failed to fetch images" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {

  try {

    const body = await request.json();

    const {
      title,
      imageUrl,
      category,

      chatgptPrompt,
      geminiPrompt,
      midjourneyPrompt,
    } = body;

    const image = await prisma.image.create({
      data: {
        title,
        imageUrl,
        category,

        chatgptPrompt,
        geminiPrompt,
        midjourneyPrompt,
      },
    });

    return Response.json(image);

  } catch (error) {

    console.error(error);

    return Response.json(
      { error: "Failed to upload image" },
      { status: 500 }
    );
  }
}