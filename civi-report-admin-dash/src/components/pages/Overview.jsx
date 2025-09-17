import { motion } from "framer-motion";
import {
  FaTasks,
  FaHourglassHalf,
  FaSpinner,
  FaCheckCircle,
  FaBuilding,
  FaChartPie,
} from "react-icons/fa";
import StatCard from "../StatCard";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";
import Reports from "./Reports";
import apiClient from "../../api/apiClient";
import React, { useState, useEffect } from "react";

const statusColors = {
  PENDING: "#facc15",
  IN_PROGRESS: "#a855f7",
  RESOLVED: "#22c55e",
};

const priorityColors = {
  High: "#e64747",
  Medium: "#f5c20b",
  Low: "#10b981",
};

const categoryData = [
  { name: "Water", value: 15, color: "#3b82f6" },
  { name: "Sanitation", value: 12, color: "#22c55e" },
  { name: "Roads", value: 9, color: "#f43f5e" },
  { name: "Electricity", value: 7, color: "#a855f7" },
  { name: "Parks", value: 5, color: "#f59e0b" },
];

function Overview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOverviewData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiClient.get("/dashboard/overview");
        setData(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOverviewData();
  }, []);

  const formatPieData = (issuesByStatus) => {
    if (!issuesByStatus) return [];
    return Object.entries(issuesByStatus).map(([status, value]) => ({
      name: status.replace(/_/g, " "),
      value,
      color: statusColors[status] || "#8884d8",
    }));
  };

  const formatBarData = (issuesByDept) => {
    if (!issuesByDept) return [];
    return Object.entries(issuesByDept).map(([deptName, priorityMap]) => ({
      name: deptName,
      High: priorityMap.HIGH || 0,
      Medium: priorityMap.MEDIUM || 0,
      Low: priorityMap.LOW || 0,
    }));
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-lg">
        Loading dashboard data...{" "}
        <FaSpinner className="animate-spin inline" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-600 text-lg">{error}</div>
    );
  }

  const formattedPieData = formatPieData(data?.issuesByStatus);
  const formattedBarData = formatBarData(data?.issuesByDepartmentAndPriority);

  return (
    <div className="p-4 sm:p-6 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 min-h-screen">
      <motion.h2
        className="text-2xl sm:text-3xl font-bold text-indigo-700 mb-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Dashboard Overview
      </motion.h2>
      <motion.p
        className="text-gray-600 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        A snapshot of issues, departments, and resolutions in real-time.
      </motion.p>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <motion.div whileHover={{ scale: 1.05 }}>
          <StatCard
            title="Total Issues"
            value={data?.totalIssues || 0}
            icon={<FaTasks size={20} />}
            color="bg-gradient-to-r from-blue-400 to-indigo-500"
          />
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }}>
          <StatCard
            title="Pending"
            value={data?.pendingIssues || 0}
            icon={<FaHourglassHalf size={20} />}
            color="bg-gradient-to-r from-amber-400 to-orange-500"
          />
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }}>
          <StatCard
            title="In Progress"
            value={data?.inProgressIssues || 0}
            icon={<FaSpinner size={20} className="animate-spin" />}
            color="bg-gradient-to-r from-violet-400 to-rose-500"
          />
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }}>
          <StatCard
            title="Resolved"
            value={data?.resolvedIssues || 0}
            icon={<FaCheckCircle size={20} />}
            color="bg-gradient-to-r from-green-400 to-emerald-600"
          />
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <motion.div
          className="bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl lg:col-span-2"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-indigo-700 flex items-center gap-2">
            <FaTasks className="text-indigo-600" /> Issues by Department & Priority
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={formattedBarData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="High" stackId="a" fill={priorityColors.High} radius={[6, 6, 0, 0]} />
              <Bar dataKey="Medium" stackId="a" fill={priorityColors.Medium} />
              <Bar dataKey="Low" stackId="a" fill={priorityColors.Low} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart - Status */}
        <motion.div
          className="bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-indigo-700 flex items-center gap-2">
            <FaChartPie className="text-pink-600" /> Status Overview
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={formattedPieData} dataKey="value" nameKey="name" outerRadius={100} label>
                {formattedPieData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Dummy Category Chart */}
        <motion.div
          className="bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-indigo-700 flex items-center gap-2">
            <FaBuilding className="text-blue-600" /> Reports by Category
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={100} label>
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Reports Section */}
      <div className="mt-6">
        <Reports />
      </div>
    </div>
  );
}

export default Overview;
