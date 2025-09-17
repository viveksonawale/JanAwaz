import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const initialUsers = [
  {
    dept: "Water Supply",
    role: "Admin",
    name: "Mr. Sharma",
    email: "watersupply.sharma@gov.in",
  },
  {
    dept: "Water Supply",
    role: "Officer-in-Charge",
    name: "Mr. Reddy",
    email: "officer.water@gov.in",
  },
  {
    dept: "Water Supply",
    role: "Staff",
    name: "Mr. Das",
    email: "staff.das@gov.in",
  },
  {
    dept: "Electrical",
    role: "Admin",
    name: "Ms. Rao",
    email: "electrical.rao@gov.in",
  },
  {
    dept: "Electrical",
    role: "Officer-in-Charge",
    name: "Mr. Sen",
    email: "officer.electrical@gov.in",
  },
  {
    dept: "Electrical",
    role: "Staff",
    name: "Mr. Roy",
    email: "staff.roy@gov.in",
  },
  {
    dept: "Sanitation",
    role: "Admin",
    name: "Mr. Khan",
    email: "sanitation.khan@gov.in",
  },
  // {
  //   dept: "Sanitation",
  //   role: "Officer-in-Charge",
  //   name: "Ms. Gupta",
  //   email: "officer.sanitation@gov.in",
  // },
  // {
  //   dept: "Sanitation",
  //   role: "Staff",
  //   name: "Mr. Ali",
  //   email: "staff.ali@gov.in",
  // },
];

function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [searchQuery, setSearchQuery] = useState("");

  const roleColors = {
    Admin: "bg-red-100 text-red-600",
    "Officer-in-Charge": "bg-blue-100 text-blue-600",
    Staff: "bg-green-100 text-green-600",
  };

  const handleEdit = (user) => {
    console.log("Edit user:", user);
  };

  const handleDelete = (userEmail) => {
    setUsers(users.filter((u) => u.email !== userEmail));
  };

  const filteredUsers = users.filter((user) => {
    const query = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.dept.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query)
    );
  });

  return (
    <div className="p-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50  max-w-screen  md:m-2">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-500 to-purple-700 px-6 py-4 rounded-t-2xl flex justify-between items-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
            <img
              src="https://img.icons8.com/fluency/48/group.png"
              alt="Users Logo"
            />
            User Management
          </h2>
        </div>

        {/* Search bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 p-4">
          <input
            type="text"
            placeholder="🔍 Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-2/3 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="min-w-screen text-sm text-center border-collapse">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="px-6 py-3 min-w-[150px] text-left">Name</th>
                <th className="px-6 py-3 min-w-[200px] text-left">Email</th>
                <th className="hidden sm:table-cell px-6 py-3 min-w-[150px] text-left">
                  Department
                </th>{" "}
                {/* Hidden on xs */}
                <th className="px-6 py-3 min-w-[150px] text-left">Role</th>
                <th className="px-6 py-3 min-w-[180px]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user, index) => (
                  <tr key={index} className="hover:bg-purple-50 transition">
                    <td className="px-6 py-3 font-medium text-gray-800 text-left whitespace-nowrap">
                      {user.name}
                    </td>
                    <td className="px-6 py-3 text-gray-600 text-left whitespace-nowrap">
                      {user.email}
                    </td>
                    <td className="hidden sm:table-cell px-6 py-3 text-gray-600 text-left whitespace-nowrap">
                      {user.dept}
                    </td>{" "}
                    {/* Hidden on xs */}
                    <td className="px-6 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          roleColors[user.role]
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                        {/* Admin → Only Edit */}
                        {user.role === "Admin" && (
                          <button
                            onClick={() => handleEdit(user)}
                            className="px-3 py-1 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 flex items-center gap-1 text-sm"
                          >
                            <FaEdit /> Edit
                          </button>
                        )}

                        {/* Staff & Officer-in-Charge → Edit + Delete */}
                        {(user.role === "Staff" ||
                          user.role === "Officer-in-Charge") && (
                          <>
                            <button
                              onClick={() => handleEdit(user)}
                              className="px-3 py-1 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 flex items-center gap-1 text-sm"
                            >
                              <FaEdit /> Edit
                            </button>
                            <button
                              onClick={() => handleDelete(user.email)}
                              className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-1 text-sm"
                            >
                              <FaTrash /> Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserManagement;