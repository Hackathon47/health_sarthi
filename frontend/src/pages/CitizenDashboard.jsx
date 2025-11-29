// frontend/src/pages/CitizenDashboard.jsx
import { useState } from "react";
import toast from "react-hot-toast";

import IndiaMap3D from "../components/IndiaMap3D.jsx";
import CitySelector from "../components/CitySelector.jsx";
import AgentStatusCard from "../components/AgentStatusCard.jsx";
import { runCitizenAgent } from "../api/aqiApi.js";

export default function CitizenDashboard() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleRunAgent = async () => {
    if (!city) {
      setError("Please select a city first.");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const data = await runCitizenAgent(city);
      setResult(data);

      if (data.triggered) {
        toast.success(data.message || "Alerts sent successfully.");
      } else {
        toast(data.message || "Agent completed. No alerts sent.");
      }
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.error || "Failed to run agent.");
      toast.error("Failed to run agent.");
    } finally {
      setLoading(false);
    }
  };

  const logLines = [];
  if (result?.aqi !== undefined && city) {
    logLines.push(`Live AQI for ${city}: ${result.aqi}.`);
  }
  if (result?.message) {
    logLines.push(result.message);
  }

  return (
    <div className="space-y-5">
      <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] gap-6 items-stretch">
        <IndiaMap3D />

        <div className="rounded-3xl bg-white/80 backdrop-blur border border-slate-200 shadow-xl px-6 py-6 flex flex-col">
          <div className="flex justify-between items-start gap-4">
            <div>
              <div className="text-xs tracking-[0.18em] uppercase text-slate-400">
                Citizen Agent
              </div>
              <h1 className="mt-1 text-xl font-semibold">
                City AQI Alert Console
              </h1>
              <p className="mt-1 text-xs text-slate-500 max-w-sm">
                Select a major Indian city and run the agent. If AQI crosses the
                safety threshold, alerts are sent only to citizens of that city
                and a public update is posted.
              </p>
            </div>

            {result?.aqi !== undefined && (
              <div className="text-right">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                  Live AQI
                </div>
                <div className="mt-1 text-2xl font-semibold text-slate-900">
                  {result.aqi}
                </div>
                <div className="mt-1 text-[11px] text-slate-500">
                  Threshold: 150
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 space-y-4 flex-1 flex flex-col">
            <CitySelector
              value={city}
              onChange={setCity}
              disabled={loading}
              variant="light"
            />

            <button
              type="button"
              onClick={handleRunAgent}
              disabled={loading || !city}
              className="w-full rounded-2xl bg-slate-900 text-white text-sm font-semibold py-2.5 shadow-md hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition"
            >
              {loading ? "Running agent..." : "Run Agent and Send Alerts"}
            </button>

            {loading && (
              <div className="text-xs text-slate-500 mt-1 animate-pulse">
                Evaluating AQI and preparing citizen alert…
              </div>
            )}

            {error && (
              <div className="text-xs text-red-500 bg-red-50 border border-red-200 rounded-2xl px-3 py-2">
                {error}
              </div>
            )}

            {result?.alertText && (
              <div className="mt-2 rounded-3xl border border-slate-200 bg-slate-50 shadow-inner px-4 py-3 text-xs text-slate-700 max-h-40 overflow-y-auto">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 mb-1">
                  Alert Preview
                </div>
                <p className="whitespace-pre-line">{result.alertText}</p>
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
  );
}
