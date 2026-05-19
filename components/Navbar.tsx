export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-800 bg-black text-white">
      
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-yellow-400 flex items-center justify-center text-black font-bold">
          ✦
        </div>

        <h1 className="text-2xl font-bold">
          Prompt<span className="text-yellow-400">Vault</span>
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <button>Browse</button>
        <button>Trending</button>
        <button>Community</button>
        <button>Upload</button>
      </div>

      <div className="flex items-center gap-4">
        <button className="border border-gray-700 px-4 py-2 rounded-lg">
          Sign In
        </button>

        <button className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold">
          Get Prompts
        </button>
      </div>

    </nav>
  );
}