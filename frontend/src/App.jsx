import { useState } from "react";
import axios from "axios";
import {
  ShieldCheck,
  Newspaper,
  Search,
  Loader2,
  Sparkles,
  BrainCircuit,
  Copy,
  Trash2,
  Orbit,
  Satellite,
} from "lucide-react";

function App() {
  const [news, setNews] = useState("");
  const [prediction, setPrediction] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeNews = async () => {
    if (news.trim() === "") {
      alert("Please enter some news text.");
      return;
    }

    setLoading(true);
    setPrediction("");
    setConfidence(0);
    setExplanation("");
    setError("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", {
        text: news,
      });

      setPrediction(response.data.prediction);
      setConfidence(response.data.confidence);
      setExplanation(response.data.explanation || "");
    } catch (err) {
      console.error(err);
      setError("Failed to connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setNews("");
    setPrediction("");
    setConfidence(0);
    setExplanation("");
    setError("");
  };

  const copyResult = () => {
    navigator.clipboard.writeText(
      `Prediction: ${prediction}\nConfidence: ${confidence}%`
    );
    alert("Result Copied!");
  };

  const isReal = prediction === "REAL";

  return (
    <div className="min-h-screen bg-[#0b1220] relative overflow-hidden">
      {/* ---------- Starfield ---------- */}
      <div className="fixed inset-0 overflow-hidden">
        <div className="stars-layer stars-small"></div>
        <div className="stars-layer stars-medium"></div>
        <div className="stars-layer stars-large"></div>
      </div>

      {/* ---------- Nebula glows ---------- */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[130px] rounded-full -top-32 -left-24"></div>
      <div className="absolute w-[420px] h-[420px] bg-violet-500/10 blur-[130px] rounded-full top-1/3 -right-32"></div>
      <div className="absolute w-[380px] h-[380px] bg-blue-500/10 blur-[130px] rounded-full bottom-0 left-1/4"></div>

      <div className="relative z-10 p-6 md:p-10 pt-8">
        <div className="max-w-7xl mx-auto">
          {/* ---------- Header ---------- */}
          <div className="flex justify-center">
            <div className="relative bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-400/20 p-6 rounded-full glow-ring">
              <ShieldCheck className="text-cyan-300" size={46} />
              <Orbit
                className="absolute -top-3 -right-3 text-violet-300/70 animate-[spin_18s_linear_infinite]"
                size={22}
              />
            </div>
          </div>

          <h1 className="font-display text-center text-5xl lg:text-6xl font-bold text-white mt-6 tracking-tight">
            Truth<span className="text-gradient-space">Lens</span> AI
          </h1>
          <p className="text-center text-slate-400 mt-4 text-lg md:text-xl font-body">
            Signal from the noise — AI-powered fake news detection
          </p>

          <div className="flex justify-center mt-6">
            <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-300 backdrop-blur-md">
              <Sparkles size={16} />
              <span className="text-sm font-medium tracking-wide">
                ML Classification + Generative Explanations
              </span>
            </div>
          </div>

          {/* ---------- Main Grid ---------- */}
          <div className="grid lg:grid-cols-2 gap-8 mt-14">
            {/* LEFT PANEL */}
            <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl p-8 glow-ring hover:border-cyan-400/30 hover:glow-ring-active transition-all duration-500">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/20">
                  <Newspaper className="text-cyan-300" size={20} />
                </div>
                <h2 className="font-display text-white text-xl font-semibold">
                  Paste News
                </h2>
              </div>

              <textarea
                value={news}
                onChange={(e) => setNews(e.target.value)}
                placeholder="Paste your article here..."
                className="w-full h-72 bg-[#0a1120] rounded-2xl p-5 text-white text-[15px] leading-relaxed outline-none resize-none border border-white/10 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-500/20 transition-all placeholder:text-slate-500"
              />

              <div className="flex justify-between items-center mt-4">
                <p className="text-slate-500 text-sm font-mono-tech">
                  {news.length} characters
                </p>

                <button
                  onClick={clearAll}
                  className="flex items-center gap-2 text-slate-400 hover:text-red-300 transition-colors text-sm"
                >
                  <Trash2 size={15} />
                  Clear
                </button>
              </div>

              <button
                onClick={analyzeNews}
                disabled={loading}
                className="mt-6 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 rounded-xl py-4 text-white font-semibold text-lg flex items-center justify-center gap-3 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:scale-[1.01] transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Scanning article...
                  </>
                ) : (
                  <>
                    <Search size={20} />
                    Analyze News
                  </>
                )}
              </button>
            </div>

            {/* RIGHT PANEL */}
            <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl p-8 glow-ring hover:border-cyan-400/30 hover:glow-ring-active transition-all duration-500 flex flex-col">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-400/20">
                  <Satellite className="text-violet-300" size={20} />
                </div>
                <h2 className="font-display text-white text-xl font-semibold">
                  Analysis Result
                </h2>
              </div>

              {error && (
                <p className="text-red-400 mt-6 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                  {error}
                </p>
              )}

              {!prediction && !loading && !error && (
                <div className="flex-1 flex flex-col items-center justify-center text-center mt-6 py-10">
                  <Orbit className="text-slate-600 mb-4" size={36} />
                  <p className="text-slate-500 max-w-xs">
                    Paste a news article and click{" "}
                    <span className="text-slate-300">"Analyze News"</span> to
                    receive an AI-powered prediction and confidence score.
                  </p>
                </div>
              )}

              {loading && (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 text-slate-400 mt-6 py-10">
                  <Loader2 className="animate-spin text-cyan-400" size={28} />
                  <p className="text-sm">Cross-referencing signals...</p>
                </div>
              )}

              {prediction && (
                <>
                  <div className="mt-8">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-3.5 h-3.5 rounded-full animate-pulse ${
                          isReal ? "bg-emerald-400" : "bg-rose-400"
                        }`}
                      ></div>
                      <div
                        className={`font-display text-5xl md:text-6xl font-bold ${
                          isReal ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {prediction}
                      </div>
                    </div>

                    <p className="text-slate-500 mt-6 text-xs uppercase tracking-[0.2em] font-medium">
                      Confidence Score
                    </p>

                    <div className="w-full h-2.5 bg-white/5 rounded-full mt-3 overflow-hidden border border-white/5">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isReal
                            ? "bg-gradient-to-r from-emerald-500 to-emerald-300"
                            : "bg-gradient-to-r from-rose-500 to-rose-300"
                        }`}
                        style={{
                          width: `${Math.min(100, Math.max(0, confidence))}%`,
                        }}
                      ></div>
                    </div>

                    <p className="text-white mt-3 text-lg font-semibold font-mono-tech">
                      {confidence}%
                    </p>

                    <button
                      onClick={copyResult}
                      className="mt-5 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-cyan-300 flex items-center gap-2 hover:bg-white/10 hover:border-cyan-400/30 transition text-sm"
                    >
                      <Copy size={16} />
                      Copy Result
                    </button>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-center gap-3 mb-4">
                      <BrainCircuit className="text-cyan-300" size={18} />
                      <h3 className="font-display text-white text-lg font-semibold">
                        AI Analysis
                      </h3>
                    </div>

                    <div className="bg-black/20 border border-white/5 rounded-2xl p-5 text-slate-300 leading-7 whitespace-pre-line text-[15px]">
                      {explanation !== ""
                        ? explanation
                        : isReal
                        ? `✔ Appears to be authentic.\n✔ Language is neutral.\n✔ Passed ML classification.\n✔ No suspicious indicators detected.`
                        : `✔ The article appears suspicious.\n✔ Classified as fake by the ML model.\n✔ Verify from trusted news sources before sharing.`}
                    </div>

                    <p className="text-xs text-slate-500 mt-5 leading-relaxed">
                      ⚠️ Predictions are generated using a machine learning
                      model and should be verified using trusted news sources.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* ---------- Footer ---------- */}
          <footer className="mt-16 border-t border-white/10 pt-8 text-center">
            <p className="text-slate-500">
              Developed with{" "}
              <span className="text-rose-400">❤</span> by{" "}
              <span className="text-cyan-300 font-semibold">
                Dipanshi Pandey
              </span>
            </p>
            <p className="text-slate-600 text-sm mt-2 font-mono-tech tracking-wide">
              React • FastAPI • Scikit-Learn • Random Forest
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
