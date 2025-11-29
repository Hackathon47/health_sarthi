// frontend/src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import CitizenDashboard from "./pages/CitizenDashboard.jsx";
import HospitalDashboard from "./pages/HospitalDashboard.jsx";
import MapView from "./pages/MapView.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import { useThemeMode } from "./context/ThemeContext.jsx";

export default function App() {
  const { mode } = useThemeMode();

  return (
    <MainLayout>
      <Routes>
        {/* Root goes to current mode dashboard */}
        <Route
          path="/"
          element={
            mode === "citizen" ? <CitizenDashboard /> : <HospitalDashboard />
          }
        />
        <Route path="/citizen" element={<CitizenDashboard />} />
        <Route path="/hospital" element={<HospitalDashboard />} />
        <Route path="/map" element={<MapView />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  );
}
