import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Card from "../../components/ui/Card";
import Loader from "../../components/ui/Loader";
import {
  flatDashboardAPI,
  occupancyData,
  visitorMovementData,
} from "../../utils/flatDashboardData";

const StatCard = ({ label, value, loading }) => (
  <Card padding="lg" className="h-full">
    {loading ? (
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse" />
        <div className="h-8 bg-gray-200 rounded animate-pulse w-2/3" />
      </div>
    ) : (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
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

const DonutChart = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader />
      </div>
    );
  }

  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-64 h-64">
        <svg viewBox="0 0 200 200" className="transform -rotate-90">
          {data.map((item, index) => {
            const percentage = (item.value / total) * 100;
            const angle = (percentage / 100) * 360;
            const startAngle = currentAngle;
            const endAngle = currentAngle + angle;
            currentAngle = endAngle;

            const startAngleRad = (startAngle * Math.PI) / 180;
            const endAngleRad = (endAngle * Math.PI) / 180;
            const largeArcFlag = angle > 180 ? 1 : 0;

            const x1 = 100 + 80 * Math.cos(startAngleRad);
            const y1 = 100 + 80 * Math.sin(startAngleRad);
            const x2 = 100 + 80 * Math.cos(endAngleRad);
            const y2 = 100 + 80 * Math.sin(endAngleRad);

            return (
              <path
                key={index}
                d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                fill={item.color}
                className="transition-all duration-300 hover:opacity-80"
              />
            );
          })}
        </svg>
      </div>
      <div className="text-center">
        <p className="text-4xl font-bold text-[var(--color-text-primary)] mb-1">
          {Math.round((data[0].value / total) * 100)}%
        </p>
        <p className="text-sm text-[var(--color-text-secondary)] mb-4">
          Occupancy Rate
        </p>
        <div className="flex justify-center gap-6">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-[var(--color-text-primary)] font-medium">
                {item.name}: {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const BarChart = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-8 bg-gray-200 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.visitors));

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
          <div className="w-12 text-sm text-[var(--color-text-secondary)]">
            {item.month}
          </div>
          <div className="flex-1 relative">
            <div className="h-8 bg-[var(--color-bg-tertiary)] rounded overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.visitors / maxValue) * 100}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="h-full bg-black rounded"
              />
            </div>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-[var(--color-text-primary)]">
              {item.visitors}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [occupancy, setOccupancy] = useState(null);
  const [visitors, setVisitors] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [statsData, occupancyData, visitorsData] = await Promise.all([
          flatDashboardAPI.getDashboardStats(),
          flatDashboardAPI.getOccupancyData(),
          flatDashboardAPI.getVisitorMovement(),
        ]);
        setStats(statsData);
        setOccupancy(occupancyData);
        setVisitors(visitorsData);
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">
          Dashboard
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Overview of your flat management system
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Flats"
          value={stats?.totalFlats || 0}
          loading={loading}
        />
        <StatCard
          label="Occupied"
          value={stats?.occupied || 0}
          loading={loading}
        />
        <StatCard label="Vacant" value={stats?.vacant || 0} loading={loading} />
        <StatCard
          label="Pending Maintenance"
          value={stats?.pendingMaintenance || 0}
          loading={loading}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="lg">
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
            Occupancy Rate
          </h2>
          <DonutChart data={occupancy ?? occupancyData} loading={loading} />
        </Card>

        <Card padding="lg">
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
            Monthly Visitor Movement
          </h2>
          <BarChart data={visitors ?? visitorMovementData} loading={loading} />
        </Card>
      </div>
    </div>
  );
}
