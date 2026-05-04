"use client";

import { FREE_LIMIT } from "@/hooks/useSaved";

interface Props {
  onClose: () => void;
}

export default function UpgradeModal({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
      <div className="relative w-full max-w-sm rounded-2xl p-6 shadow-2xl" style={{ backgroundColor: "#1a3a2a", border: "1px solid rgba(255,255,255,0.1)" }}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/40 hover:text-white/80 transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-5">
          <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white">You've hit your free limit</h2>
          <p className="text-sm mt-1" style={{ color: "#a8c5b0" }}>
            Free accounts can save up to {FREE_LIMIT} recipes.
          </p>
        </div>

        <div className="rounded-xl p-4 mb-5 space-y-2.5" style={{ backgroundColor: "#2d5a3d" }}>
          {[
            "Unlimited saved recipes",
            "Shopping list — combine ingredients across recipes",
            "Weekly meal planner",
            "No ads (coming soon)",
          ].map((feature) => (
            <div key={feature} className="flex items-center gap-2.5 text-sm text-white">
              <svg className="w-4 h-4 shrink-0 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </div>
          ))}
        </div>

        <div className="text-center mb-3">
          <p className="text-2xl font-bold text-white">$4.99<span className="text-sm font-normal" style={{ color: "#a8c5b0" }}> / month</span></p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-full font-semibold text-white text-sm transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#f97316" }}
        >
          Upgrade to Premium
        </button>
        <button
          onClick={onClose}
          className="w-full mt-2 py-2 text-sm transition-colors"
          style={{ color: "#a8c5b0" }}
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}
