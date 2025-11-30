import { useEffect, useState } from "react";
import API from "../../api/api";
import io from "socket.io-client";

const socket = io("http://localhost:1916");

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  Users,
  BookOpen,
  TrendingUp,
  FileText,
  Loader,
  AlertCircle,
} from "lucide-react";

function Analytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      setError(null);
      const { data } = await API.get("/admin/stats");
      setStats(data);
    } catch (err) {
      setError("Failed to load analytics data");
      console.error("Error fetching stats:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();

    socket.on("updateStats", (data) => {
      console.log("📡 Live update received:", data);
      fetchStats(); // Refresh stats dynamically
    });
    return () => socket.disconnect();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center">
        <Loader className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
        <p className="text-gray-600 text-lg font-medium">
          Loading analytics...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
        <div className="max-w-4xl mx-auto bg-red-50 border border-red-200 rounded-lg p-6 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-900">Error</h3>
            <p className="text-red-800 mt-1">{error}</p>
            <button
              onClick={fetchStats}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-gray-900">
            Analytics Dashboard
          </h2>
          <p className="text-gray-600 mt-2">
            Track your platform metrics and growth
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard
            label="Total Users"
            value={stats.totalUsers}
            icon={<Users className="w-6 h-6" />}
            color="from-blue-500 to-blue-600"
            lightColor="from-blue-50 to-blue-100"
          />
          <StatCard
            label="Total Notes"
            value={stats.totalNotes}
            icon={<BookOpen className="w-6 h-6" />}
            color="from-green-500 to-green-600"
            lightColor="from-green-50 to-green-100"
          />
          <StatCard
            label="Premium Notes"
            value={stats.totalPaidNotes}
            icon={<TrendingUp className="w-6 h-6" />}
            color="from-purple-500 to-purple-600"
            lightColor="from-purple-50 to-purple-100"
          />
          <StatCard
            label="Free Notes"
            value={stats.totalFreeNotes}
            icon={<FileText className="w-6 h-6" />}
            color="from-yellow-500 to-yellow-600"
            lightColor="from-yellow-50 to-yellow-100"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Uploads Chart */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                Monthly Uploads
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Track your monthly note uploads
              </p>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={stats.monthlyUploads || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="_id" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                  cursor={{ fill: "rgba(79, 70, 229, 0.1)" }}
                />
                <Legend />
                <Bar
                  dataKey="count"
                  fill="#4f46e5"
                  radius={[8, 8, 0, 0]}
                  name="Uploads"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Stats Summary Cards */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Summary</h3>
            <div className="space-y-4">
              <SummaryRow
                label="Total Users"
                value={stats.totalUsers}
                color="text-blue-600"
              />
              <SummaryRow
                label="Total Notes"
                value={stats.totalNotes}
                color="text-green-600"
              />
              <SummaryRow
                label="Premium Notes"
                value={stats.totalPaidNotes}
                color="text-purple-600"
              />
              <SummaryRow
                label="Free Notes"
                value={stats.totalFreeNotes}
                color="text-yellow-600"
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Quick Stats
            </h3>
            <div className="space-y-4">
              <QuickStat
                label="Notes per User"
                value={(stats.totalNotes / stats.totalUsers).toFixed(2)}
              />
              <QuickStat
                label="Premium Ratio"
                value={`${(
                  (stats.totalPaidNotes / stats.totalNotes) *
                  100
                ).toFixed(1)}%`}
              />
              <QuickStat
                label="Avg Monthly Uploads"
                value={(
                  stats.monthlyUploads?.reduce((sum, m) => sum + m.count, 0) /
                  (stats.monthlyUploads?.length || 1)
                ).toFixed(0)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 📦 Stat Card Component
function StatCard({ label, value, icon, color, lightColor }) {
  return (
    <div
      className={`bg-gradient-to-br ${color} text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`bg-gradient-to-br ${lightColor} p-3 rounded-lg opacity-30`}
        >
          {icon}
        </div>
      </div>
      <h4 className="text-sm font-medium opacity-90">{label}</h4>
      <p className="text-4xl font-bold mt-3">{value}</p>
    </div>
  );
}

// Summary Row Component
function SummaryRow({ label, value, color }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
      <span className="text-gray-600 font-medium">{label}</span>
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
    </div>
  );
}

// Quick Stat Component
function QuickStat({ label, value }) {
  return (
    <div className="py-3 border-b border-gray-100 last:border-b-0">
      <p className="text-gray-600 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-indigo-600 mt-1">{value}</p>
    </div>
  );
}

export default Analytics;
