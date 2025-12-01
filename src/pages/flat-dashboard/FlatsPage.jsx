import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import Modal from "../../components/ui/Modal";
import { flatDashboardAPI } from "../../utils/flatDashboardData";
import { showToast } from "../../utils/toast";

export default function FlatsPage() {
  const [flats, setFlats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({
    type: "",
    flatNo: "",
    guestName: "",
  });

  useEffect(() => {
    const loadFlats = async () => {
      setLoading(true);
      try {
        const data = await flatDashboardAPI.getAllFlats();
        setFlats(data);
      } catch (error) {
        showToast.error("Failed to load flats");
      } finally {
        setLoading(false);
      }
    };
    loadFlats();
  }, []);

  const handleAction = async (action, flat) => {
    setModalData({
      type: action,
      flatNo: flat.flatNo,
      guestName: flat.currentResident || "Guest",
    });
    setShowModal(true);
  };

  const confirmAction = async () => {
    setActionLoading(modalData.type);
    try {
      if (modalData.type === "checkin") {
        await flatDashboardAPI.checkInGuest(
          modalData.flatNo,
          modalData.guestName
        );
        showToast.success("Guest checked in successfully");
        // Reload flats to show updated status
        const updatedFlats = await flatDashboardAPI.getAllFlats();
        setFlats(updatedFlats);
      } else if (modalData.type === "checkout") {
        await flatDashboardAPI.checkOutGuest(
          modalData.flatNo,
          modalData.guestName
        );
        showToast.success("Guest checked out successfully");
        // Reload flats to show updated status
        const updatedFlats = await flatDashboardAPI.getAllFlats();
        setFlats(updatedFlats);
      } else if (modalData.type === "maintenance") {
        // Update maintenance status for the flat
        const flat = flats.find((f) => f.flatNo === modalData.flatNo);
        if (flat) {
          flat.maintenanceStatus = "Pending";
          // Create a maintenance request
          const newRequest = {
            id: `m${Date.now()}`,
            flatNo: modalData.flatNo,
            issueType: "General",
            priority: "Medium",
            status: "Pending",
            assignedStaff: "Not Assigned",
            eta: "—",
            createdAt: new Date().toISOString(),
          };
          await flatDashboardAPI.createMaintenanceRequest(newRequest);
        }
        showToast.success("Flat marked for maintenance");
        // Reload flats
        const updatedFlats = await flatDashboardAPI.getAllFlats();
        setFlats(updatedFlats);
      }
      setShowModal(false);
      setModalData({ type: "", flatNo: "", guestName: "" });
    } catch (error) {
      showToast.error("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusBadge = (status) => {
    const styles = {
      Occupied: "bg-black text-white",
      Vacant: "bg-gray-200 text-black",
    };
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${
          styles[status] || "bg-gray-100 text-black"
        }`}
      >
        {status}
      </span>
    );
  };

  const getMaintenanceBadge = (status) => {
    const styles = {
      Good: "bg-gray-100 text-black",
      Pending: "bg-yellow-100 text-yellow-800",
      "In Progress": "bg-blue-100 text-blue-800",
    };
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${
          styles[status] || "bg-gray-100 text-black"
        }`}
      >
        {status}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">
            All Flats
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Manage flat occupancy and maintenance
          </p>
        </div>
      </div>

      <Card padding="md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[var(--color-text-secondary)] border-b border-[var(--color-border)]">
                <th className="py-3 px-4">Flat No</th>
                <th className="py-3 px-4">Owner Name</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Current Resident</th>
                <th className="py-3 px-4">Last Check-In</th>
                <th className="py-3 px-4">Expected Check-Out</th>
                <th className="py-3 px-4">Maintenance Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {flats.map((flat, index) => (
                <motion.tr
                  key={flat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-[var(--color-border)] hover:bg-[var(--color-bg-secondary)]"
                >
                  <td className="py-3 px-4 font-medium text-[var(--color-text-primary)]">
                    {flat.flatNo}
                  </td>
                  <td className="py-3 px-4 text-[var(--color-text-primary)]">
                    {flat.ownerName}
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(flat.status)}</td>
                  <td className="py-3 px-4 text-[var(--color-text-primary)]">
                    {flat.currentResident || "—"}
                  </td>
                  <td className="py-3 px-4 text-[var(--color-text-secondary)]">
                    {formatDate(flat.lastCheckIn)}
                  </td>
                  <td className="py-3 px-4 text-[var(--color-text-secondary)]">
                    {formatDate(flat.expectedCheckOut)}
                  </td>
                  <td className="py-3 px-4">
                    {getMaintenanceBadge(flat.maintenanceStatus)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      {flat.status === "Vacant" ? (
                        <Button
                          size="sm"
                          onClick={() => handleAction("checkin", flat)}
                        >
                          Check In
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleAction("checkout", flat)}
                        >
                          Check Out
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleAction("maintenance", flat)}
                      >
                        Maintenance
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => !actionLoading && setShowModal(false)}
        title={
          modalData.type === "checkin"
            ? "Check In Guest"
            : modalData.type === "checkout"
            ? "Check Out Guest"
            : "Mark for Maintenance"
        }
        confirmText={
          modalData.type === "checkin"
            ? "Check In"
            : modalData.type === "checkout"
            ? "Check Out"
            : "Mark"
        }
        cancelText="Cancel"
        onConfirm={confirmAction}
        onCancel={() => setShowModal(false)}
        loading={actionLoading === modalData.type}
      >
        <div className="space-y-3">
          <p className="text-[var(--color-text-primary)]">
            {modalData.type === "checkin" &&
              `Check in guest for Flat ${modalData.flatNo}?`}
            {modalData.type === "checkout" &&
              `Check out guest from Flat ${modalData.flatNo}?`}
            {modalData.type === "maintenance" &&
              `Mark Flat ${modalData.flatNo} for maintenance?`}
          </p>
        </div>
      </Modal>
    </div>
  );
}
