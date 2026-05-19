"use client";

import { useState } from "react";

type PromptModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  image: string;
  prompts: {
    chatgpt: string;
    gemini: string;
    midjourney: string;
  };
};

export default function PromptModal({
  isOpen,
  onClose,
  title,
  image,
  prompts,
}: PromptModalProps) {

  const [copied, setCopied] = useState(false);

  const [selectedTool, setSelectedTool] =
    useState("chatgpt");

  const currentPrompt =
    prompts[selectedTool as keyof typeof prompts];

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(currentPrompt);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-6">

      <div className="bg-zinc-900 rounded-2xl max-w-3xl w-full overflow-hidden border border-zinc-800">

        <img
          src={image}
          alt={title}
          className="w-full h-[400px] object-cover"
        />

        <div className="p-6">

          <div className="flex items-center justify-between">

            <h2 className="text-2xl font-bold text-white">
              {title}
            </h2>

            <button
              onClick={onClose}
              className="text-white text-xl"
            >
              ✕
            </button>

          </div>

          <div className="flex gap-3 mt-6">

            <button
              onClick={() => setSelectedTool("chatgpt")}
              className={`px-4 py-2 rounded-lg ${
                selectedTool === "chatgpt"
                  ? "bg-yellow-400 text-black"
                  : "bg-zinc-800 text-white"
              }`}
            >
              ChatGPT
            </button>

            <button
              onClick={() => setSelectedTool("gemini")}
              className={`px-4 py-2 rounded-lg ${
                selectedTool === "gemini"
                  ? "bg-yellow-400 text-black"
                  : "bg-zinc-800 text-white"
              }`}
            >
              Gemini
            </button>

            <button
              onClick={() => setSelectedTool("midjourney")}
              className={`px-4 py-2 rounded-lg ${
                selectedTool === "midjourney"
                  ? "bg-yellow-400 text-black"
                  : "bg-zinc-800 text-white"
              }`}
            >
              Midjourney
            </button>

          </div>

          <div className="mt-6 bg-black rounded-xl p-4 border border-zinc-800">

            <p className="text-yellow-400 text-sm mb-2">
              {selectedTool} Prompt
            </p>

            <p className="text-gray-300 leading-7">
              {currentPrompt}
            </p>

          </div>

          <button
            onClick={copyPrompt}
            className="mt-6 w-full bg-yellow-400 text-black py-3 rounded-xl font-semibold"
          >
            {copied ? "Copied!" : "Copy Prompt"}
          </button>

        </div>

      </div>

    </div>
  );
}