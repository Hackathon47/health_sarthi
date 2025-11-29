// frontend/src/components/ToggleSwitch.jsx
import { useThemeMode } from "../context/ThemeContext.jsx";

export default function ToggleSwitch({ onToggle }) {
  const { isCitizen } = useThemeMode();

  return (
    <button
      type="button"
      onClick={onToggle}
      className="relative inline-flex h-8 w-16 items-center rounded-full bg-slate-900/80 border border-white/20 shadow-inner transition"
    >
      <span
        className={
          "absolute inset-y-0 my-0.5 flex w-1/2 items-center justify-center text-[10px] font-semibold transition-colors " +
          (isCitizen ? "left-0 text-slate-900" : "left-0 text-slate-300")
        }
      >
        C
      </span>
      <span
        className={
          "absolute inset-y-0 my-0.5 flex w-1/2 items-center justify-center text-[10px] font-semibold transition-colors " +
          (isCitizen
            ? "right-0 text-slate-300"
            : "right-0 text-emerald-200")
        }
      >
        H
      </span>
      <span
        className={
          "inline-block h-7 w-7 transform rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 shadow-md shadow-sky-500/50 transition-transform " +
          (isCitizen ? "translate-x-1" : "translate-x-8")
        }
      />
    </button>
  );
}
