"use client";

import { useState } from "react";

const AUDIENCES = ["General B2B", "Developers/Technical", "Marketing professionals", "Sales teams", "Enterprise executives", "SMB owners", "E-commerce businesses"];
const CONVERSION_GOALS = ["Lead generation", "Demo request", "Free trial signup", "Purchase", "Email signup", "Content download"];

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-purple-300 mt-4 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed.replace("- ","")}</li>;
    if (/^\d+\.\s/.test(trimmed)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{trimmed.replace(/^\d+\.\s/,"")}</li>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [competitorUrl, setCompetitorUrl] = useState("");
  const [yourProductUrl, setYourProductUrl] = useState("");
  const [keyDifferentiators, setKeyDifferentiators] = useState("");
  const [targetAudience, setTargetAudience] = useState(AUDIENCES[0]);
  const [primaryConversionGoal, setPrimaryConversionGoal] = useState(CONVERSION_GOALS[0]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!competitorUrl.trim() || !yourProductUrl.trim()) { setError("Please enter both competitor and your product URLs."); return; }
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ competitorUrl, yourProductUrl, keyDifferentiators, targetAudience, primaryConversionGoal }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result);
      setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">🔍</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Competitor Landing Page Analyzer</h1>
            <p className="text-xs text-slate-400">Competitive analysis · Gap analysis · DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Outsmart Your Competition 🔍</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Generate detailed competitive landing page analyses with hero breakdowns, gap analysis, and actionable recommendations.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🔗 Competitor URL *</label>
              <input value={competitorUrl} onChange={(e) => setCompetitorUrl(e.target.value)}
                placeholder="e.g. https://competitor.com"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400" />
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🔗 Your Product URL *</label>
              <input value={yourProductUrl} onChange={(e) => setYourProductUrl(e.target.value)}
                placeholder="e.g. https://yourproduct.com"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400" />
            </div>
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">⚡ Key Differentiators</label>
            <input value={keyDifferentiators} onChange={(e) => setKeyDifferentiators(e.target.value)}
              placeholder="e.g. AI-powered, 50% cheaper, faster setup..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">👥 Target Audience</label>
              <select value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-400">
                {AUDIENCES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🎯 Primary Conversion Goal</label>
              <select value={primaryConversionGoal} onChange={(e) => setPrimaryConversionGoal(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-400">
                {CONVERSION_GOALS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin text-xl">⚙️</span> Analyzing competitor pages...</> : <><span>🔍</span> Analyze Competitor Landing Pages</>}
          </button>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}

        {done && result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-purple-500/10 border-b border-purple-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔍</span>
                <p className="text-purple-300 font-bold text-sm">Competitor Landing Page Analysis</p>
              </div>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">
                📋 Copy All
              </button>
            </div>
            <div className="px-6 py-5">
              {renderMarkdown(result)}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600">AI Competitor Landing Page Analyzer · DeepSeek · {new Date().getFullYear()}</p>
      </div>
    </main>
  );
}
