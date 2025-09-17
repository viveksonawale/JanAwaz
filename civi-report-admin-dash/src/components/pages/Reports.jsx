import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import apiClient from "../../api/apiClient"; // 1. Import apiClient
import { FaSpinner } from "react-icons/fa"; // 2. Import a spinner icon

// 3. Helper function to format status
const formatStatus = (status) => {
  if (status === 'IN_PROGRESS') return 'In Progress';
  if (status === 'PENDING') return 'Pending';
  if (status === 'RESOLVED') return 'Resolved';
  return 'Unknown';
};

const statusColors = {
  Pending: "bg-yellow-200 text-yellow-800",
  "In Progress": "bg-purple-200 text-purple-800",
  Resolved: "bg-green-200 text-green-800",
};

// Static department data
const departments = [
  {
    name: "Water Supply",
    head: "Mr. Sharma",
    contact: "9876543210",
    email: "watersupply.sharma@gov.in",
  },
  {
    name: "Electrical",
    head: "Ms. Rao",
    contact: "9876512345",
    email: "electrical.rao@gov.in",
  },
  // ... (other departments)
  {
    name: "Public Works",
    head: "Mr. Patel",
    contact: "9876534567",
    email: "publicworks.patel@gov.in",
  },
];

function Reports() {
  // 4. Set up state for issues, loading, and errors
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 5. Fetch data from the backend
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        setLoading(true);
        setError(null);
        // This is the call to your backend!
        const response = await apiClient.get('/api/issues');
        setIssues(response.data); // Save the issues
      } catch (err) {
        console.error(err);
        setError("Failed to load issues.");
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []); // Runs once on component mount

  // 6. Handle Loading state
  if (loading) {
    return (
      <div className="p-6 text-center text-lg">
        Loading issues... <FaSpinner className="animate-spin inline" />
      </div>
    );
  }

  // 7. Handle Error state
  if (error) {
    return <div className="p-6 text-center text-red-600 text-lg">{error}</div>;
  }

  return (
    <div className="flex flex-col lg:flex-row justify-center h-auto gap-5 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 rounded-2xl max-w-screen">
      {/* Issues Section */}
      <div className="bg-white rounded-2xl shadow-lg p-4 overflow-y-auto border border-gray-100 flex-grow lg:flex-[4] max-w-full">
        <h2 className="text-2xl font-bold mb-6 text-purple-700 flex items-center gap-2">
          📝 Government Issues Report
        </h2>
        
        {/* 8. Map over the REAL issues from the state */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }, // Faster stagger
            },
          }}
        >
          {issues.map((issue) => {
            // 9. Format the status from the backend
            const friendlyStatus = formatStatus(issue.status);
            
            return (
              <motion.div
                key={issue.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.03 }}
                className="bg-gradient-to-br from-violet-100 to-purple-100 p-3 rounded-xl shadow-md hover:shadow-lg border-2 border-violet-400 hover:bg-purple-300 transition"
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-lg text-gray-800">
                    {/* 10. Use 'details' as the title */}
                    {issue.details}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      statusColors[friendlyStatus]
                    }`}
                  >
                    {friendlyStatus}
                  </span>
                </div>
                {/* 11. Use 'location' as the sub-detail */}
                <p className="text-sm text-gray-600 mb-2">
                  Location: {issue.location || 'Not specified'}
                </p>
                <div className="flex justify-between text-sm text-gray-500 p-2 rounded-lg">
                  <span className="flex items-center gap-1">
                    <img
                      width="20"
                      height="20"
                      src="https://img.icons8.com/stickers/100/calendar.png"
                      alt="calendar"
                    />
                    {issue.date}
                  </span>
                  <span className="font-medium text-purple-600">
                    {issue.department}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Department Section (Static) */}
      <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-200 flex-grow lg:flex-[1] max-w-full">
        <h2 className="text-3xl font-bold mb-6 text-purple-700 flex items-center gap-2">
          <img
            width="54"
            height="54"
            src="https://img.icons8.com/plasticine/100/department.png"
            alt="department"
          />
         Departments
        </h2>
        <motion.ul
          className="space-y-3"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {departments.map((dept, i) => (
            <motion.li
              key={i}
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              whileHover={{ scale: 1.05 }}
              className="p-4 mb-4 rounded-lg bg-gradient-to-r from-violet-100 to-purple-100 border border-violet-400 hover:bg-purple-300 transition"
            >
              <h3 className="font-semibold text-purple-700">
                {dept.name} - {dept.head}
              </h3>
              {/* <p className="text-sm text-gray-600">Head: {dept.head}</p> */}
              <p className="text-sm text-gray-600"> {dept.email}</p>
              <p className="text-sm text-gray-600">📞 {dept.contact}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}
export default Reports;