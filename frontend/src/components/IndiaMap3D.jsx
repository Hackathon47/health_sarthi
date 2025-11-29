// frontend/src/components/IndiaMap3D.jsx

function RadarDot({ label, className = "" }) {
  return (
    <div
      className={
        "absolute h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(52,211,153,0.9)] " +
        className
      }
    >
      <div className="absolute inset-0 rounded-full bg-emerald-300/70 blur-[6px] animate-ping [animation-duration:2.2s]" />
      <span className="absolute left-3 top-[-0.15rem] text-[9px] font-semibold tracking-wide">
        {label}
      </span>
    </div>
  );
}

export default function IndiaMap3D() {
  return (
    <div className="relative h-[24rem] md:h-[28rem] rounded-3xl bg-gradient-to-br from-sky-500/60 via-indigo-700/80 to-slate-950 overflow-hidden shadow-2xl shadow-sky-900/60 border border-white/10">
      {/* soft glass overlay */}
      <div className="absolute inset-0 backdrop-blur-sm bg-[radial-gradient(circle_at_10%_20%,rgba(255,255,255,0.18),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(56,189,248,0.4),transparent_60%)]" />

      <div className="relative z-10 h-full flex flex-col justify-between p-5 text-slate-50">
        {/* Header */}
        <div>
          <div className="text-xs tracking-[0.2em] uppercase text-sky-100/80">
            India AQI Radar
          </div>
          <h2 className="mt-1 text-xl font-semibold">
            National Air Quality View
          </h2>
          <p className="mt-2 text-xs text-sky-100/80 max-w-xs">
            Live AQI streams from top ten cities. The radar visual shows active
            regions that the AI agent is continuously monitoring.
          </p>
        </div>

        {/* Center radar orb */}
        <div className="relative flex-1 flex items-center justify-center -mt-4 md:-mt-2">
          <div className="relative h-44 w-44 md:h-56 md:w-56">
            {/* glow background */}
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_0%,rgba(59,130,246,0.6),transparent_55%),radial-gradient(circle_at_80%_100%,rgba(16,185,129,0.7),transparent_55%)] blur-[2px]" />

            {/* 🔥 Glowing & rotating radar rings */}
            <div
              className="absolute inset-1.5 rounded-full border border-sky-200/40
              [animation:spin_14s_linear_infinite,radarPulse_3.5s_ease-in-out_infinite]
              shadow-[0_0_24px_rgba(56,189,248,0.45)]"
            />
            <div
              className="absolute inset-7 rounded-full border border-sky-100/25
              [animation:spin_18s_linear_infinite_reverse,radarPulse_4s_ease-in-out_infinite]
              shadow-[0_0_18px_rgba(56,189,248,0.35)]"
            />
            <div
              className="absolute inset-12 rounded-full border border-sky-100/15
              [animation:spin_28s_linear_infinite,radarPulse_4.3s_ease-in-out_infinite]
              shadow-[0_0_14px_rgba(56,189,248,0.25)]"
            />

            {/* ✅ Perfectly centered sweep line */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* This inner box rotates around its own center */}
              <div className="relative h-full w-full [animation:spin_3s_linear_infinite]">
                {/* Line goes from center to top, so bottom = center */}
                <div
                  className="
                    absolute left-1/2 top-0
                    w-[2px] h-1/2
                    -translate-x-1/2
                    bg-gradient-to-b from-sky-300 via-transparent to-transparent
                    shadow-[0_0_10px_rgba(56,189,248,0.7)]
                  "
                />
              </div>
            </div>

            {/* Central pulse dot */}
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-100 shadow-[0_0_25px_rgba(56,189,248,0.9)]" />

            {/* City dots (approx India layout) */}
            <RadarDot label="Delhi" className="top-[26%] left-[50%]" />
            <RadarDot label="Kolkata" className="top-[36%] left-[70%]" />
            <RadarDot label="Mumbai" className="top-[55%] left-[32%]" />
            <RadarDot label="Bengaluru" className="top-[68%] left-[47%]" />
            <RadarDot label="Chennai" className="top-[72%] left-[58%]" />
          </div>
        </div>

        {/* Footer */}
        <div className="text-[11px] flex justify-between gap-3">
          <span className="text-sky-100/80">
            Sense · Analyse · Act pipeline ready
          </span>
          <span className="text-sky-100/60">Live feed: AQI agent online</span>
        </div>
      </div>
    </div>
  );
}
