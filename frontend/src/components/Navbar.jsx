// frontend/src/components/Navbar.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import ToggleSwitch from "./ToggleSwitch.jsx";
import { useThemeMode } from "../context/ThemeContext.jsx";

export default function Navbar() {
  const { isCitizen, isHospital, setMode } = useThemeMode();
  const location = useLocation();
  const navigate = useNavigate();

  const onToggle = () => {
    if (isCitizen) {
      setMode("hospital");
      navigate("/hospital");
    } else {
      setMode("citizen");
      navigate("/citizen");
    }
  };

  const activePath = location.pathname;

  const navBase =
    "px-3 py-1.5 rounded-full text-sm font-medium transition backdrop-blur border";
  const activeClasses =
    "bg-white/90 text-slate-900 border-white/60 shadow-lg shadow-sky-500/20";
  const inactiveClasses =
    "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10";

  return (
    <header className="sticky top-0 z-40 px-4 md:px-8 lg:px-16 py-3">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between rounded-3xl border border-white/15 bg-white/10 dark:bg-slate-950/40 backdrop-blur-lg shadow-lg shadow-slate-900/40 px-4 md:px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-sky-400 via-emerald-400 to-blue-600 shadow-md shadow-sky-500/40 flex items-center justify-center text-xs font-semibold text-white tracking-wide">
              HS
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wide uppercase">
                Health Sarthi
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                AI Crisis Coordinator
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              className={
                navBase +
                " " +
                (activePath === "/map" ? activeClasses : inactiveClasses)
              }
              onClick={() => navigate("/map")}
            >
              View Map
            </button>
            <button
              className={
                navBase +
                " " +
                (activePath === "/reports" ? activeClasses : inactiveClasses)
              }
              onClick={() => navigate("/reports")}
            >
              Reports
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-xs text-slate-600 dark:text-slate-200 font-medium">
              {isCitizen ? "Citizen Dashboard" : "Hospital Dashboard"}
            </div>
            <ToggleSwitch onToggle={onToggle} />
          </div>
        </div>

        <div className="mt-2 flex md:hidden gap-2">
          <Link
            to="/map"
            className={
              navBase +
              " w-full text-center " +
              (activePath === "/map" ? activeClasses : inactiveClasses)
            }
          >
            View Map
          </Link>
          <Link
            to="/reports"
            className={
              navBase +
              " w-full text-center " +
              (activePath === "/reports" ? activeClasses : inactiveClasses)
            }
          >
            Reports
          </Link>
        </div>
      </div>
    </header>
  );
}
