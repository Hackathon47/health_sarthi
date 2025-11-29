// frontend/src/components/AgentStatusCard.jsx
export default function AgentStatusCard({ phase, logLines }) {
  return (
    <div className="mt-4 rounded-3xl border border-slate-200/70 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 backdrop-blur shadow-lg shadow-slate-900/10 px-5 py-4">
      <div className="grid md:grid-cols-3 gap-4 text-sm">
        <div>
          <div className="font-semibold text-slate-800 dark:text-slate-100">
            Sense: Data Acquisition
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Reading live AQI streams and city metadata in real time.
          </p>
        </div>
        <div>
          <div className="font-semibold text-slate-800 dark:text-slate-100">
            Think: AI Analysis
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {phase === "idle"
              ? "Waiting for city selection and agent trigger."
              : "Evaluating thresholds, population and risk factors."}
          </p>
        </div>
        <div>
          <div className="font-semibold text-slate-800 dark:text-slate-100">
            Act: Actions Log
          </div>
          <ul className="mt-1 text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
            {logLines?.length ? (
              logLines.map((line, idx) => <li key={idx}>• {line}</li>)
            ) : (
              <li>• Action log will appear here once the agent runs.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
