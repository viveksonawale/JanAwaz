import React, { useState } from "react";
import { FaExclamationCircle, FaPaperPlane, FaTimes } from "react-icons/fa";

function SubmitIssuesForm() {
  const [form, setForm] = useState({
    title: "",
    category: "",
    priority: "",
    description: "",
    steps: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Submitted Issue:!");
    // Add submit logic here (API call, etc.)
  };

  const handleCancel = () => {
    setForm({
      title: "",
      category: "",
      priority: "",
      description: "",
      steps: "",
    });
  };

  return (
    <div className="bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 sm:p-6 min-h-screen flex flex-col items-center">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-2xl border border-violet-700 w-full max-w-3xl mx-auto transition-transform duration-300 hover:scale-[1.01]">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-4 sm:px-6 py-3 sm:py-4 rounded-t-2xl flex items-center gap-2">
          <FaExclamationCircle className="text-white text-lg sm:text-xl" />
          <h2 className="text-base sm:text-lg font-bold text-white">
            Submit Issue to Development Team
          </h2>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-5">
          <p className="text-gray-600 text-sm sm:text-base mb-2">
            Report bugs, request features, or submit any technical issues that
            need developer attention.
          </p>

          {/* Issue Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Issue Title *
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Brief description of the issue"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 text-sm sm:text-base"
              required
            />
          </div>

          {/* Category + Priority */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 text-sm sm:text-base"
                required
              >
                <option value="">Select category</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Feature Request">Feature Request</option>
                <option value="Performance Issue">Performance Issue</option>
                <option value="Security Concern">Security Concern</option>
                <option value="UI/UX Improvement">UI/UX Improvement</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority *
              </label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 text-sm sm:text-base"
                required
              >
                <option value="">Select priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Issue Description *
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Provide detailed information about the issue..."
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 text-sm sm:text-base"
              rows={3}
              required
            />
          </div>

          {/* Steps to Reproduce */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Steps to Reproduce (Optional)
            </label>
            <textarea
              name="steps"
              value={form.steps}
              onChange={handleChange}
              placeholder="1. Go to... 2. Click on... 3. See error..."
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 text-sm sm:text-base"
              rows={2}
            />
          </div>

          {/* Actions */}
          <div className="flex flex-row md:flex-row justify-end  gap-3 md:gap-4">
            <button
              type="button"
              className="w-[35%] sm:w-auto px-4 sm:px-5 py-2 bg-gray-300 text-gray-800 rounded-lg shadow hover:bg-gray-400 transition flex items-center justify-center gap-2 text-sm sm:text-base"
              onClick={handleCancel}
            >
              <FaTimes /> Cancel
            </button>
            <button
              type="submit"
              className="w-[35%] sm:w-auto px-4 sm:px-5 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <FaPaperPlane /> Submit Issue
            </button>
          </div>
        </form>
      </div>

      {/* Notes */}
      <div className="mt-6 w-full max-w-3xl">
        <div className="bg-indigo-50 border-2 border-indigo-800 rounded-xl p-4 text-sm sm:text-base text-gray-700 space-y-2">
          <h3 className="font-semibold text-indigo-700 flex items-center gap-2">
            <FaExclamationCircle /> Important Notes
          </h3>
          <ul className="list-disc pl-5 sm:pl-8 space-y-1">
            <li>Issues are reviewed within 24–48 hours</li>
            <li>Critical issues are prioritized immediately</li>
            <li>You’ll receive updates via email notifications</li>
            <li>For urgent outages, please contact support directly</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SubmitIssuesForm;
