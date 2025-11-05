// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow px-4 py-2 flex items-center justify-between">
      <Link to="/" className="font-bold text-lg">Task Dashboard</Link>
      <div className="flex items-center gap-3">
        <DarkModeToggle />
        {currentUser ? (
          <>
            <span className="text-sm hidden sm:inline">{currentUser.email}</span>
            <button onClick={handleLogout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="px-3 py-1 bg-blue-600 text-white rounded">Login</Link>
            <Link to="/signup" className="px-3 py-1 border rounded">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
