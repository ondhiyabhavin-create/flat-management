import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Card from "../../components/ui/Card";
import Loader from "../../components/ui/Loader";
import {
  flatDashboardAPI,
  monthlyOccupancyReport,
  maintenanceCompletionRate,
  guestMovementSummary,
} from "../../utils/flatDashboardData";

const BarChart = ({ data, loading, label }) => {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-8 bg-gray-200 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  const maxValue = Math.max(
    ...data.map((d) => d.occupied || d.occupancyRate || 0)
  );

  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <motion.div
          key={item.month}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center gap-4"
        >
          <div className="w-20 text-sm text-[var(--color-text-secondary)]">
            {item.month}
          </div>
          <div className="flex-1 relative">
            <div className="h-8 bg-[var(--color-bg-tertiary)] rounded overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${
                    ((item.occupied || item.occupancyRate || 0) / maxValue) *
                    100
                  }%`,
                }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="h-full bg-black rounded"
              />
            </div>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-[var(--color-text-primary)]">
              {item.occupied || item.occupancyRate?.toFixed(1) || 0}
              {label === "Occupancy Rate" && "%"}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default function ReportsPage() {
  const [occupancyReport, setOccupancyReport] = useState(null);
  const [completionRate, setCompletionRate] = useState(null);
  const [guestSummary, setGuestSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReports = async () => {
      setLoading(true);
      try {
        const [occupancy, completion, guests] = await Promise.all([
          flatDashboardAPI.getMonthlyOccupancyReport(),
          flatDashboardAPI.getMaintenanceCompletionRate(),
          flatDashboardAPI.getGuestMovementSummary(),
        ]);
        setOccupancyReport(occupancy);
        setCompletionRate(completion);
        setGuestSummary(guests);
      } catch (error) {
        console.error("Failed to load reports", error);
      } finally {
        setLoading(false);
      }
    };
    loadReports();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">
          Reports
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          View analytics and performance metrics
        </p>
      </div>

      {/* Monthly Occupancy Report */}
      <Card padding="lg">
        <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
          Monthly Occupancy Report
        </h2>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader />
          </div>
        ) : (
          <div className="space-y-6">
            <BarChart
              data={occupancyReport || monthlyOccupancyReport}
              loading={loading}
              label="Occupancy"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[var(--color-border)]">
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                  Average Occupancy
                </p>
                <p className="text-2xl font-bold text-[var(--color-text-primary)]">
                  {occupancyReport
                    ? (
                        occupancyReport.reduce(
                          (sum, item) => sum + item.occupancyRate,
                          0
                        ) / occupancyReport.length
                      ).toFixed(1)
                    : 0}
                  %
                </p>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                  Peak Month
                </p>
                <p className="text-2xl font-bold text-[var(--color-text-primary)]">
                  {occupancyReport
                    ? occupancyReport.reduce((max, item) =>
                        item.occupancyRate > max.occupancyRate ? item : max
                      ).month
                    : "—"}
                </p>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                  Current Occupancy
                </p>
                <p className="text-2xl font-bold text-[var(--color-text-primary)]">
                  {occupancyReport
                    ? occupancyReport[
                        occupancyReport.length - 1
                      ].occupancyRate.toFixed(1)
                    : 0}
                  %
                </p>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Maintenance Completion Rate */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="lg">
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
            Maintenance Completion Rate
          </h2>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-5xl font-bold text-[var(--color-text-primary)] mb-2">
                  {(completionRate?.thisMonth || 0).toFixed(1)}%
                </p>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  This Month
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--color-border)]">
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                    Last Month
                  </p>
                  <p className="text-2xl font-bold text-[var(--color-text-primary)]">
                    {(completionRate?.lastMonth || 0).toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                    Average
                  </p>
                  <p className="text-2xl font-bold text-[var(--color-text-primary)]">
                    {(completionRate?.average || 0).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Guest Movement Summary */}
        <Card padding="lg">
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
            Guest Movement Summary
          </h2>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                    Total Guests
                  </p>
                  <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                    {guestSummary?.totalGuests || 0}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                    This Month
                  </p>
                  <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                    {guestSummary?.thisMonth || 0}
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-[var(--color-border)] space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    Average Stay
                  </span>
                  <span className="text-lg font-semibold text-[var(--color-text-primary)]">
                    {guestSummary?.averageStay || "—"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    Peak Month
                  </span>
                  <span className="text-lg font-semibold text-[var(--color-text-primary)]">
                    {guestSummary?.peakMonth || "—"}
                  </span>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
