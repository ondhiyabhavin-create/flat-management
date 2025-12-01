import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import { flatDashboardAPI } from "../../utils/flatDashboardData";
import { showToast } from "../../utils/toast";

const GuestCard = ({ guest, onAction, actionLabel, actionType, loading }) => (
  <Card padding="md" className="border border-[var(--color-border)]">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">
          {guest.guestName}
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] mb-2">
          Flat {guest.flatNumber}
        </p>
        <div className="space-y-1 text-sm">
          {guest.expectedTime && (
            <p className="text-[var(--color-text-secondary)]">
              Expected: {new Date(guest.expectedTime).toLocaleString("en-IN")}
            </p>
          )}
          {guest.checkInTime && (
            <p className="text-[var(--color-text-secondary)]">
              Check-in: {new Date(guest.checkInTime).toLocaleString("en-IN")}
            </p>
          )}
          {guest.expectedCheckOut && (
            <p className="text-[var(--color-text-secondary)]">
              Check-out:{" "}
              {new Date(guest.expectedCheckOut).toLocaleString("en-IN")}
            </p>
          )}
          <p className="text-[var(--color-text-secondary)]">
            Duration: {guest.duration}
          </p>
          <span
            className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
              guest.status === "Pending" || guest.status === "Pending Checkout"
                ? "bg-yellow-100 text-yellow-800"
                : guest.status === "Approved" || guest.status === "Active"
                ? "bg-green-100 text-green-800"
                : "bg-gray-100 text-black"
            }`}
          >
            {guest.status}
          </span>
        </div>
      </div>
      {onAction && (
        <Button
          size="sm"
          onClick={() => onAction(guest.id, actionType)}
          loading={loading === guest.id}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  </Card>
);

export default function GuestsPage() {
  const [expectedGuests, setExpectedGuests] = useState([]);
  const [inHouseGuests, setInHouseGuests] = useState([]);
  const [checkOutToday, setCheckOutToday] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    const loadGuests = async () => {
      setLoading(true);
      try {
        const [expected, inHouse, checkOut] = await Promise.all([
          flatDashboardAPI.getExpectedGuests(),
          flatDashboardAPI.getInHouseGuests(),
          flatDashboardAPI.getCheckOutToday(),
        ]);
        setExpectedGuests(expected);
        setInHouseGuests(inHouse);
        setCheckOutToday(checkOut);
      } catch (error) {
        showToast.error("Failed to load guests");
      } finally {
        setLoading(false);
      }
    };
    loadGuests();
  }, []);

  const handleApproveEntry = async (id) => {
    setActionLoading(id);
    try {
      await flatDashboardAPI.approveGuestEntry(id);
      showToast.success("Guest entry approved");
      // Refresh data
      const expected = await flatDashboardAPI.getExpectedGuests();
      setExpectedGuests(expected);
    } catch (error) {
      showToast.error("Failed to approve entry");
    } finally {
      setActionLoading(null);
    }
  };

  const handleMarkExit = async (id) => {
    setActionLoading(id);
    try {
      await flatDashboardAPI.markGuestExit(id);
      showToast.success("Guest exit marked");
      // Refresh data
      const [inHouse, checkOut] = await Promise.all([
        flatDashboardAPI.getInHouseGuests(),
        flatDashboardAPI.getCheckOutToday(),
      ]);
      setInHouseGuests(inHouse);
      setCheckOutToday(checkOut);
    } catch (error) {
      showToast.error("Failed to mark exit");
    } finally {
      setActionLoading(null);
    }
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
      <div>
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">
          Guest Management
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Manage guest entries and exits
        </p>
      </div>

      {/* Expected Guests Today */}
      <div>
        <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-4">
          Expected Guests Today
        </h2>
        {expectedGuests.length === 0 ? (
          <Card padding="lg">
            <p className="text-center text-[var(--color-text-secondary)] py-8">
              No guests expected today
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {expectedGuests.map((guest, index) => (
              <motion.div
                key={guest.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GuestCard
                  guest={guest}
                  onAction={handleApproveEntry}
                  actionLabel="Approve Entry"
                  actionType="approve"
                  loading={actionLoading}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* In-House Guests */}
      <div>
        <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-4">
          In-House Guests
        </h2>
        {inHouseGuests.length === 0 ? (
          <Card padding="lg">
            <p className="text-center text-[var(--color-text-secondary)] py-8">
              No guests currently in-house
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {inHouseGuests.map((guest, index) => (
              <motion.div
                key={guest.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GuestCard
                  guest={guest}
                  onAction={handleMarkExit}
                  actionLabel="Mark Exit"
                  actionType="exit"
                  loading={actionLoading}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Check-Out Today */}
      <div>
        <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-4">
          Check-Out Today
        </h2>
        {checkOutToday.length === 0 ? (
          <Card padding="lg">
            <p className="text-center text-[var(--color-text-secondary)] py-8">
              No check-outs scheduled for today
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {checkOutToday.map((guest, index) => (
              <motion.div
                key={guest.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GuestCard
                  guest={guest}
                  onAction={handleMarkExit}
                  actionLabel="Mark Exit"
                  actionType="exit"
                  loading={actionLoading}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
