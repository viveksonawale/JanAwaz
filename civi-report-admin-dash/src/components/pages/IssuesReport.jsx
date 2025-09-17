import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaCalendarAlt,
  FaEye,
  FaEdit,
  FaMapMarkerAlt,
} from "react-icons/fa";

const issuesData = [
  {
    id: 1,
    name: "Water Leakage in Main Road",
    dept: "Water Supply",
    date: "2025-09-05",
    detail: "Severe water leakage causing road damage near Station Road.",
    status: "In Progress",
    location: {
      address: "Station Road, Sector 5",
      city: "Pune",
      lat: 18.5204,
      lng: 73.8567,
    },
    photo: "https://source.unsplash.com/600x400/?water,leakage,road",
  },
  {
    id: 2,
    name: "Streetlight Not Working",
    dept: "Electrical",
    date: "2025-09-07",
    detail: "Several streetlights not working in Sector 8.",
    status: "Pending",
    location: {
      address: "Sector 8, Near Community Hall",
      city: "Delhi",
      lat: 28.7041,
      lng: 77.1025,
    },
    photo: "https://source.unsplash.com/600x400/?streetlight,night",
  },
  {
    id: 3,
    name: "Garbage Not Collected",
    dept: "Sanitation",
    date: "2025-09-03",
    detail: "Garbage bins overflowing in Market Area for 3 days.",
    status: "Resolved",
    location: {
      address: "Main Market Area",
      city: "Mumbai",
      lat: 19.076,
      lng: 72.8777,
    },
    photo: "https://source.unsplash.com/600x400/?garbage,trash",
  },
  {
    id: 4,
    name: "Broken Footpath",
    dept: "Public Works",
    date: "2025-09-02",
    detail: "Cracks and uneven tiles on footpath near school.",
    status: "In Progress",
    location: {
      address: "Near City School, Sector 12",
      city: "Jaipur",
      lat: 26.9124,
      lng: 75.7873,
    },
    photo: "https://source.unsplash.com/600x400/?footpath,broken",
  },
  {
    id: 5,
    name: "Park Benches Damaged",
    dept: "Parks",
    date: "2025-09-06",
    detail: "Several benches in Central Park are broken and unsafe.",
    status: "Pending",
    location: {
      address: "Central Park, Sector 9",
      city: "Indore",
      lat: 22.7196,
      lng: 75.8577,
    },
    photo: "https://source.unsplash.com/600x400/?park,bench",
  },
  {
    id: 6,
    name: "Potholes on Main Road",
    dept: "Public Works",
    date: "2025-09-08",
    detail: "Large potholes reported on City Center Road, slowing traffic.",
    status: "In Progress",
    location: {
      address: "City Center Road",
      city: "Ahmedabad",
      lat: 23.0225,
      lng: 72.5714,
    },
    photo: "https://source.unsplash.com/600x400/?pothole,road",
  },
  {
    id: 7,
    name: "Overflowing Drainage",
    dept: "Sanitation",
    date: "2025-09-04",
    detail: "Drainage overflowing near Market Street causing foul smell.",
    status: "Pending",
    location: {
      address: "Market Street, Sector 3",
      city: "Surat",
      lat: 21.1702,
      lng: 72.8311,
    },
    photo: "https://source.unsplash.com/600x400/?drainage,sewage",
  },
  // {
  //   id: 8,
  //   name: "Transformer Spark",
  //   dept: "Electrical",
  //   date: "2025-09-09",
  //   detail: "Residents reported sparks from transformer near Sector 12.",
  //   status: "Resolved",
  //   location: {
  //     address: "Sector 12, Near Transformer",
  //     city: "Gurugram",
  //     lat: 28.4595,
  //     lng: 77.0266,
  //   },
  //   photo: "https://source.unsplash.com/600x400/?transformer,electric",
  // },
];

function IssuesReport() {
  const [issues, setIssues] = useState(issuesData);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [isViewModal, setIsViewModal] = useState(false);
  const [isEditModal, setIsEditModal] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("Newest");
  const [hoveredIssueId, setHoveredIssueId] = useState(null);

  const [selectedDept, setSelectedDept] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const statusStyles = {
    Resolved: "bg-green-100 text-green-700 border border-green-300",
    "In Progress": "bg-yellow-100 text-yellow-700 border border-yellow-300",
    Pending: "bg-red-100 text-red-700 border border-red-300",
  };

  const statusIcons = {
    Resolved: <FaCheckCircle className="inline mr-1 text-green-600" />,
    "In Progress": <FaClock className="inline mr-1 text-yellow-600" />,
    Pending: <FaExclamationTriangle className="inline mr-1 text-red-600" />,
  };

  const updateStatus = (id, newStatus) => {
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === id ? { ...issue, status: newStatus } : issue
      )
    );
    setIsEditModal(false);
  };

  const filteredIssues = issues
    .filter((issue) =>
      issue.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((issue) =>
      deptFilter === "All" ? true : issue.dept === deptFilter
    )
    .filter((issue) =>
      statusFilter === "All" ? true : issue.status === statusFilter
    )
    .filter(
      (issue) =>
        (selectedDept === "" || issue.dept === selectedDept) &&
        (selectedStatus === "" || issue.status === selectedStatus) &&
        (selectedCity === "" || issue.location.city === selectedCity)
    )
    .sort((a, b) =>
      sortOrder === "Newest"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );

  return (
    <div className="p-4 sm:p-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 min-h-screen max-w-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 flex items-center gap-1">
          📋 Issue Reports
        </h2>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 bg-white p-4 rounded-xl shadow mb-6 border">
        {/* Search (takes 2 columns on sm and 1 on lg) */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search issues..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-lg"
          />
        </div>

        {/* Department */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            🏢
          </span>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-lg"
          >
            <option value="All">All Departments</option>
            <option value="Water Supply">Water Supply</option>
            <option value="Electrical">Electrical</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Public Works">Public Works</option>
            <option value="Parks">Parks</option>
          </select>
        </div>

        {/* Status */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            📊
          </span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-lg"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        {/* Location */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            📍
          </span>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-lg"
          >
            <option value="">All Locations</option>
            {[...new Set(issuesData.map((issue) => issue.location.city))]
              .sort((a, b) => a.localeCompare(b))
              .map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
          </select>
        </div>

        {/* Sort */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            ⏳
          </span>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-lg"
          >
            <option value="Newest">Newest First</option>
            <option value="Oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <motion.div
        className="bg-white rounded-2xl shadow-lg border mx-auto overflow-x-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm sm:text-base">
            <thead className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
              <tr>
                <th className="px-3 sm:px-4 py-2 sm:py-3">Issue ID</th>
                <th className="px-3 sm:px-4 py-2 sm:py-3">Details</th>

                {/* Department - hidden below md */}
                <th className="px-3 sm:px-4 py-2 sm:py-3 hidden md:table-cell">
                  Department
                </th>

                <th className="px-3 sm:px-4 py-2 sm:py-3">Status</th>
                <th className="px-3 sm:px-4 py-2 sm:py-3">Date</th>

                {/* Location - hidden below md */}
                <th className="px-3 sm:px-4 py-2 sm:py-3 hidden md:table-cell">
                  Location
                </th>

                <th className="px-3 sm:px-4 py-2 sm:py-3 text-center">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-purple-50 transition">
                    <td className="px-4 py-3 font-semibold text-gray-700">
                      ISS-{issue.id.toString().padStart(3, "0")}
                    </td>

                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800">{issue.name}</p>
                      <p className="text-sm text-gray-500">{issue.detail}</p>
                    </td>

                    {/* Department - hidden on mobile */}
                    <td className="px-4 py-3 text-gray-600 hidden md:table-cell">
                      {issue.dept}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          statusStyles[issue.status]
                        }`}
                      >
                        {statusIcons[issue.status]} {issue.status}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-gray-600 flex items-center gap-1">
                      <img
                        width="20"
                        height="20"
                        src="https://img.icons8.com/stickers/100/calendar.png"
                        alt="calendar"
                      />
                      {issue.date}
                    </td>

                    {/* Location - hidden on mobile */}
                    <td className="px-4 py-3 hidden md:table-cell">
                      {issue.location.city}
                    </td>

                    <td className="px-4 py-3 text-center space-x-2">
                      <button
                        onClick={() => {
                          setSelectedIssue(issue);
                          setIsViewModal(true);
                        }}
                        className="p-2 rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-600"
                      >
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    No issues found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* View Modal */}
      {isViewModal && selectedIssue && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-2">
          <div className="bg-white rounded-2xl w-full max-w-2xl sm:w-[650px] shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">
                {selectedIssue.name}
              </h3>
              <button
                className="text-white hover:text-gray-200"
                onClick={() => setIsViewModal(false)}
              >
                ✖
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-700">
                <strong>Description:</strong> {selectedIssue.detail}
              </p>
              <p>
                <strong>Department:</strong> {selectedIssue.dept}
              </p>
              <p>
                <strong>Reported Date:</strong>{" "}
                <FaCalendarAlt className="inline text-gray-500 mr-1" />
                {selectedIssue.date}
              </p>
              <p className="flex items-center">
                <FaMapMarkerAlt className="text-red-500 mr-2" />
                <span>
                  {selectedIssue.location.address} -{" "}
                  {selectedIssue.location.city} <br />
                  {selectedIssue.location.lat}, {selectedIssue.location.lng}
                </span>
              </p>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => setIsViewModal(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
                >
                  Close
                </button>

                {selectedIssue.status === "Pending" && (
                  <>
                    <button
                      onClick={() =>
                        updateStatus(selectedIssue.id, "In Progress")
                      }
                      className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                    >
                      Mark In Progress
                    </button>
                    <button
                      onClick={() => updateStatus(selectedIssue.id, "Resolved")}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                      Mark Resolved
                    </button>
                  </>
                )}

                {selectedIssue.status === "In Progress" && (
                  <button
                    onClick={() => updateStatus(selectedIssue.id, "Resolved")}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default IssuesReport;
