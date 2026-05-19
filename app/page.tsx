"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import PromptModal from "@/components/PromptModal";

type SelectedImage = {
  title: string;
  image: string;
  category: string;

  prompts: {
    chatgpt: string;
    gemini: string;
    midjourney: string;
  };
};

type ImageType = {
  id: string;
  title: string;
  imageUrl: string;
  category: string;

  chatgptPrompt: string;
  geminiPrompt: string;
  midjourneyPrompt: string;
};

export default function Home() {

  const [images, setImages] = useState<ImageType[]>([]);

  const [selectedImage, setSelectedImage] =
    useState<SelectedImage | null>(null);

  useEffect(() => {

    async function fetchImages() {

      const res = await fetch("/api/images");

      const data = await res.json();

      setImages(data);
    }

    fetchImages();

  }, []);

  return (
    <main className="bg-black min-h-screen">

      <Navbar />

      <Hero />

      <Gallery
        images={images}
        onSelect={(img) => setSelectedImage(img)}
      />

      <PromptModal
        isOpen={selectedImage !== null}
        onClose={() => setSelectedImage(null)}
        title={selectedImage?.title || ""}
        image={selectedImage?.image || ""}

        prompts={
          selectedImage?.prompts || {
            chatgpt: "",
            gemini: "",
            midjourney: "",
          }
        }
      />

    </main>
  );
}