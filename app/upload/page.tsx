"use client";

import { useState } from "react";

export default function UploadPage() {

  const [title, setTitle] = useState("");

  const [imageUrl, setImageUrl] = useState("");

  const [category, setCategory] = useState("");

  const [chatgptPrompt, setChatgptPrompt] =
    useState("");

  const [geminiPrompt, setGeminiPrompt] =
    useState("");

  const [midjourneyPrompt, setMidjourneyPrompt] =
    useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    const res = await fetch("/api/images", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        title,
        imageUrl,
        category,
        chatgptPrompt,
        geminiPrompt,
        midjourneyPrompt,
      }),
    });

    if (res.ok) {

      alert("Image uploaded successfully!");

      setTitle("");
      setImageUrl("");
      setCategory("");

      setChatgptPrompt("");
      setGeminiPrompt("");
      setMidjourneyPrompt("");

    } else {

      alert("Upload failed.");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-20">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Upload AI Prompt
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800"
          />

          <input
            type="text"
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) =>
              setImageUrl(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800"
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800"
          />

          <textarea
            placeholder="ChatGPT Prompt"
            value={chatgptPrompt}
            onChange={(e) =>
              setChatgptPrompt(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 h-32"
          />

          <textarea
            placeholder="Gemini Prompt"
            value={geminiPrompt}
            onChange={(e) =>
              setGeminiPrompt(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 h-32"
          />

          <textarea
            placeholder="Midjourney Prompt"
            value={midjourneyPrompt}
            onChange={(e) =>
              setMidjourneyPrompt(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 h-32"
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold"
          >
            Upload Prompt
          </button>

        </form>

      </div>

    </main>
  );
}