// frontend/src/components/CitySelector.jsx
import { CITIES } from "../api/aqiApi";

export default function CitySelector({ value, onChange, disabled }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-slate-600 dark:text-slate-200 uppercase tracking-[0.15em]">
        Select City
      </label>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/80 px-3 py-2.5 text-sm shadow-inner focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent"
      >
        <option value="">Choose a city</option>
        {CITIES.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
}
