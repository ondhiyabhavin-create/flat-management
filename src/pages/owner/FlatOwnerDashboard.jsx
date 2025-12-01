import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import OwnerDashboard from "./OwnerDashboard";
import FlatOwnerComplaints from "./FlatOwnerComplaints";
import FlatOwnerComplaintDetail from "./FlatOwnerComplaintDetail";
import TenantManagement from "../TenantManagement";

export default function FlatOwnerDashboard() {
  return (
    <DashboardLayout basePath="/owner/flat-dashboard">
      <Routes>
        <Route index element={<OwnerDashboard ownerType="FLAT" />} />
        <Route path="complaints" element={<FlatOwnerComplaints />} />
        <Route path="complaints/:id" element={<FlatOwnerComplaintDetail />} />
        <Route path="tenants" element={<TenantManagement />} />
        <Route
          path="*"
          element={<Navigate to="/owner/flat-dashboard" replace />}
        />
      </Routes>
    </DashboardLayout>
  );
}
