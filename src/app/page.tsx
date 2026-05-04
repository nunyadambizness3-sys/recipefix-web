import { recipes } from "@/data/recipes";
import RecipeFeed from "@/components/RecipeFeed";

export default function FeedPage() {
  return (
    <div className="min-h-screen bg-[#1a3a2a]">
      <header className="sticky top-0 z-10 px-6 py-4 flex items-center gap-3" style={{ backgroundColor: "#122a1e" }}>
        <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <span className="text-lg font-bold text-white tracking-tight">RecipeFix</span>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-white mb-1">Today&apos;s Recipes</h1>
        <p className="text-sm text-green-300 mb-6">Tap a card to see the full recipe.</p>
        <RecipeFeed recipes={recipes} />
      </main>
    </div>
  );
}
