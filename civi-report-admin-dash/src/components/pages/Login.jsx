import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from '../../api/apiClient';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // 2. Add state for error messages
  const navigate = useNavigate();

  // 3. Make handleSubmit an async function
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear any previous errors

    try {
      // 4. Call the backend login endpoint
      const response = await apiClient.post('/auth/login', {
        email: email,
        password: password
      });

      // 5. Get data from the successful response
      const { token, name, role } = response.data;

      // 6. Store token and user info in the browser's localStorage
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify({ name, role }));

      // 7. Call onLogin (from App.jsx) to update the app state
      onLogin(response.data);
      
      // 8. Navigate to the dashboard (only after login is successful)
      navigate("/overview"); 

    } catch (err) {
      // 9. If login fails, show an error message
      console.error(err);
      setError("Login failed. Please check your email and password.");
    }
  };


  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 px-4">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">
          Admin Login
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 text-sm sm:text-base"
          >
            Login
          </button>
        </form>
        <p className="text-center text-xs sm:text-sm text-blue-600 mt-4 cursor-pointer">
          Forgot Password?
        </p>
      </div>
    </div>
  );
}
