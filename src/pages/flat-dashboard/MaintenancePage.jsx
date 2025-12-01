import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import { flatDashboardAPI } from "../../utils/flatDashboardData";
import { showToast } from "../../utils/toast";

const StatCard = ({ label, value, loading }) => (
  <Card padding="lg" className="h-full">
    {loading ? (
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse" />
        <div className="h-8 bg-gray-200 rounded animate-pulse w-2/3" />
      </div>
    ) : (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-2">
          {label}
        </p>
        <p className="text-4xl font-bold text-[var(--color-text-primary)]">
          {value}
        </p>
      </motion.div>
    )}
  </Card>
);

export default function MaintenancePage() {
  const [overview, setOverview] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [overviewData, requestsData] = await Promise.all([
          flatDashboardAPI.getMaintenanceOverview(),
          flatDashboardAPI.getMaintenanceRequests(),
        ]);
        setOverview(overviewData);
        setRequests(requestsData);
      } catch (error) {
        showToast.error("Failed to load maintenance data");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingStatus(id);
    try {
      await flatDashboardAPI.updateMaintenanceStatus(id, newStatus);
      showToast.success("Status updated successfully");
      // Refresh requests and overview
      const [updatedRequests, updatedOverview] = await Promise.all([
        flatDashboardAPI.getMaintenanceRequests(),
        flatDashboardAPI.getMaintenanceOverview(),
      ]);
      setRequests(updatedRequests);
      setOverview(updatedOverview);
    } catch (error) {
      showToast.error("Failed to update status");
    } finally {
      setUpdatingStatus(null);
    }
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      High: "bg-red-100 text-red-800",
      Medium: "bg-yellow-100 text-yellow-800",
      Low: "bg-gray-100 text-black",
    };
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-semibold ${
          styles[priority] || "bg-gray-100 text-black"
        }`}
      >
        {priority}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-800",
      "In Progress": "bg-blue-100 text-blue-800",
      Completed: "bg-green-100 text-green-800",
    };
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-semibold ${
          styles[status] || "bg-gray-100 text-black"
        }`}
      >
        {status}
      </span>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString || dateString === "—") return "—";
    return new Date(dateString).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">
          Maintenance Overview
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Track and manage maintenance requests
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Requests"
          value={overview?.totalRequests || 0}
          loading={loading}
        />
        <StatCard
          label="Pending"
          value={overview?.pending || 0}
          loading={loading}
        />
        <StatCard
          label="In Progress"
          value={overview?.inProgress || 0}
          loading={loading}
        />
        <StatCard
          label="Completed"
          value={overview?.completed || 0}
          loading={loading}
        />
      </div>

      {/* Maintenance Requests List */}
      <Card padding="md">
        <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
          Maintenance Requests
        </h2>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader />
          </div>
        ) : requests.length === 0 ? (
          <p className="text-center text-[var(--color-text-secondary)] py-12">
            No maintenance requests
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[var(--color-text-secondary)] border-b border-[var(--color-border)]">
                  <th className="py-3 px-4">Flat No</th>
                  <th className="py-3 px-4">Issue Type</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Assigned Staff</th>
                  <th className="py-3 px-4">ETA</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request, index) => (
                  <motion.tr
                    key={request.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-[var(--color-border)] hover:bg-[var(--color-bg-secondary)]"
                  >
                    <td className="py-3 px-4 font-medium text-[var(--color-text-primary)]">
                      {request.flatNo}
                    </td>
                    <td className="py-3 px-4 text-[var(--color-text-primary)]">
                      {request.issueType}
                    </td>
                    <td className="py-3 px-4">
                      {getPriorityBadge(request.priority)}
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(request.status)}
                    </td>
                    <td className="py-3 px-4 text-[var(--color-text-secondary)]">
                      {request.assignedStaff}
                    </td>
                    <td className="py-3 px-4 text-[var(--color-text-secondary)]">
                      {formatDate(request.eta)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        {request.status === "Pending" && (
                          <Button
                            size="sm"
                            onClick={() =>
                              handleStatusChange(request.id, "In Progress")
                            }
                            loading={updatingStatus === request.id}
                          >
                            Start
                          </Button>
                        )}
                        {request.status === "In Progress" && (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() =>
                              handleStatusChange(request.id, "Completed")
                            }
                            loading={updatingStatus === request.id}
                          >
                            Complete
                          </Button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
