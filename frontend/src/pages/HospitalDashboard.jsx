// frontend/src/pages/HospitalDashboard.jsx
import { useState } from "react";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";

import IndiaMap3D from "../components/IndiaMap3D.jsx";
import CitySelector from "../components/CitySelector.jsx";
import AgentStatusCard from "../components/AgentStatusCard.jsx";
import { runHospitalAgent } from "../api/aqiApi.js";

export default function HospitalDashboard() {
  const [city, setCity] = useState("");
  const [context, setContext] = useState("None");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [showPlanModal, setShowPlanModal] = useState(false);

  const handleRunAgent = async () => {
    if (!city) {
      setError("Please select a city first.");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const ctxLabel = context === "None" ? "" : context;
      const data = await runHospitalAgent(city, ctxLabel);
      setResult(data);
      toast.success(`Prepared surge plan for ${city}`);
    } catch (err) {
      console.error(err);
      toast.error("Hospital agent failed.");
      setError(err?.response?.data?.error || "Failed to run hospital agent.");
    } finally {
      setLoading(false);
    }
  };

  const logLines = [];
  if (result?.aqi !== undefined) {
    logLines.push(`Live AQI for ${city}: ${result.aqi}.`);
  }
  if (result?.adviceText) {
    logLines.push("Prepared surge and staffing recommendations.");
    logLines.push("Prepared pre-festival precaution plan.");
  }

  const riskLabel =
    result?.aqi >= 250
      ? "Severe"
      : result?.aqi >= 200
      ? "Very High"
      : result?.aqi >= 150
      ? "Elevated"
      : result?.aqi >= 100
      ? "Moderate"
      : "Low";

  // Simple “AI forecast” text (for business story)
  const forecastText =
    result?.aqi >= 200
      ? "Respiratory load may rise 15–25% in the next 48 hours."
      : result?.aqi >= 150
      ? "Mild rise in ER and OPD respiratory cases expected in 24–48 hours."
      : "Current AQI suggests stable respiratory load in the next 24 hours.";

  return (
    <>
      <div className="space-y-5">
        <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] gap-6 items-stretch">
          <IndiaMap3D />

          {/* HOSPITAL CARD */}
          <div className="rounded-3xl border border-slate-700/80 bg-slate-950/80 backdrop-blur shadow-2xl shadow-black/70 px-5 py-5 text-slate-50 flex flex-col">
            <div className="flex justify-between items-start gap-2">
              <div>
                <div className="text-xs tracking-[0.18em] uppercase text-slate-400">
                  Hospital Agent
                </div>
                <h1 className="mt-1 text-xl font-semibold">
                  Surge Planning Console
                </h1>
                <p className="mt-1 text-xs text-slate-400 max-w-sm">
                  AI-powered console that helps hospitals prepare for pollution
                  surges by analysing live AQI, local context and suggesting
                  staffing, bed and oxygen planning.
                </p>
              </div>

              {result?.aqi !== undefined && (
                <div className="text-right">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    Live AQI
                  </div>
                  <div className="mt-1 text-2xl font-semibold text-emerald-300">
                    {result.aqi}
                  </div>
                  <div className="mt-1 inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-200">
                    {riskLabel} risk
                  </div>
                  {/* Small “Pro plan” hint for business model */}
                  <div className="mt-2 inline-flex items-center rounded-full border border-indigo-400/40 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-200">
                    Pro Plan Preview
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 space-y-4 flex-1 flex flex-col">
              <CitySelector
                value={city}
                onChange={setCity}
                disabled={loading}
                variant="dark"
              />

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-[0.15em]">
                  Context (Festival or Event)
                </label>
                <select
                  value={context}
                  disabled={loading}
                  onChange={(e) => setContext(e.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-slate-100 shadow-inner focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent disabled:opacity-60"
                >
                  <option value="None">None</option>
                  <option value="Diwali">Diwali</option>
                  <option value="New Year">New Year</option>
                  <option value="Winter smog season">Winter smog season</option>
                  <option value="Local festival">Local festival</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleRunAgent}
                disabled={loading || !city}
                className="w-full rounded-2xl bg-emerald-500 text-slate-950 text-sm font-semibold py-2.5 shadow-lg shadow-emerald-500/50 border border-emerald-400 hover:bg-emerald-400 disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                {loading ? "Running hospital agent..." : "Run Agent and View Plan"}
              </button>

              {loading && (
                <div className="text-xs text-slate-400 mt-1 animate-pulse">
                  Evaluating AQI and context to prepare hospital plan…
                </div>
              )}

              {error && (
                <div className="text-xs text-red-400 bg-red-950/40 border border-red-900 rounded-2xl px-3 py-2">
                  {error}
                </div>
              )}

              {/* AI Forecast + business model hint */}
              {result?.aqi !== undefined && (
                <div className="mt-1 text-[11px] rounded-2xl border border-slate-700 bg-slate-900/80 px-3 py-2 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="uppercase tracking-[0.16em] text-slate-400">
                      AI Forecast (Prototype)
                    </span>
                    <span className="text-[10px] text-indigo-300">
                      Unlock 7-day forecast with Pro plan
                    </span>
                  </div>
                  <span className="text-slate-200">
                    {forecastText}
                  </span>
                </div>
              )}

              {/* Surge & Preparedness Plan PREVIEW */}
              {result?.adviceText && (
                <div className="mt-2 rounded-3xl border border-slate-700/80 bg-gradient-to-br from-slate-900/90 via-slate-950/95 to-slate-900/90 shadow-[0_30px_80px_rgba(0,0,0,0.85)] flex flex-col">
                  <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-slate-700/70 bg-slate-950/70">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                        Surge and Preparedness Plan
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        AI-generated preview based on live AQI and selected
                        context.
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="rounded-full border border-emerald-400/50 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                        AI Draft
                      </span>
                      <span className="text-[10px] text-slate-500">
                        Review before implementation
                      </span>
                    </div>
                  </div>

                  <div className="px-4 pt-3 pb-2 text-xs max-h-32 overflow-hidden">
                    <div className="prose prose-invert prose-xs max-w-none">
                      <ReactMarkdown>{result.adviceText}</ReactMarkdown>
                    </div>
                  </div>

                  <div className="flex justify-between items-center px-4 pb-3">
                    <button
                      type="button"
                      onClick={() => setShowPlanModal(true)}
                      className="text-[11px] text-emerald-300 hover:text-emerald-200 underline underline-offset-4"
                    >
                      Open full plan
                    </button>
                    <span className="text-[10px] text-slate-500">
                      Export & sharing available in Pro plan
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <AgentStatusCard
          phase={loading ? "running" : "idle"}
          logLines={logLines}
        />
      </div>

      {/* FULL PLAN MODAL */}
      {showPlanModal && result?.adviceText && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-3xl max-h-[80vh] rounded-3xl bg-slate-950 border border-slate-700 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 pt-4 pb-3 border-b border-slate-800">
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  Hospital Surge Plan
                </div>
                <div className="text-sm text-slate-200">
                  {city || "Selected city"}
                  {context && context !== "None" ? ` · ${context}` : ""}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPlanModal(false)}
                className="text-xs px-3 py-1.5 rounded-full border border-slate-600 text-slate-200 hover:bg-slate-800"
              >
                Close
              </button>
            </div>

            <div className="px-6 py-4 text-xs overflow-y-auto">
              <div className="prose prose-invert prose-xs max-w-none">
                <ReactMarkdown>{result.adviceText}</ReactMarkdown>
              </div>
            </div>

            <div className="flex items-center justify-between px-6 py-3 border-t border-slate-800 text-[11px] text-slate-400">
              <span>
                AI-generated content. Please review with hospital clinical team
                before execution.
              </span>
              <span>
                Live AQI:{" "}
                <span className="text-emerald-300 font-semibold">
                  {result?.aqi}
                </span>
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
