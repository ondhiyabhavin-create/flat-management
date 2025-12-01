import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardPage from "./DashboardPage";
import FlatsPage from "./FlatsPage";
import MaintenancePage from "./MaintenancePage";
import GuestsPage from "./GuestsPage";
import ReportsPage from "./ReportsPage";

export default function FlatDashboard() {
  return (
    <DashboardLayout basePath="/flat-dashboard">
      <Routes>
        <Route index element={<DashboardPage />} />
        <Route path="flats" element={<FlatsPage />} />
        <Route path="maintenance" element={<MaintenancePage />} />
        <Route path="guests" element={<GuestsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="*" element={<Navigate to="/flat-dashboard" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
