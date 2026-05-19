export default function Hero() {
  return (
    <section className="text-center py-24 px-6 bg-black text-white">

      <div className="inline-block px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-sm mb-6">
        ✦ Visual Prompt Library
      </div>

      <h1 className="text-6xl font-bold leading-tight max-w-4xl mx-auto">
        Browse beautiful images,
        <span className="text-yellow-400"> copy perfect prompts.</span>
      </h1>

      <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
        Instantly get professionally structured prompts for ChatGPT,
        Midjourney, Gemini, Leonardo AI, and more.
      </p>

      <div className="flex items-center justify-center gap-4 mt-10">

        <button className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold">
          Explore Prompts
        </button>

        <button className="border border-gray-700 px-6 py-3 rounded-xl">
          Upload Image
        </button>

      </div>

    </section>
  );
}