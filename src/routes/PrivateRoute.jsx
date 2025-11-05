// src/routes/PrivateRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children }) {
  const { currentUser, loadingAuth } = useAuth();
  if (loadingAuth) return <div className="p-6">Loading...</div>;
  return currentUser ? children : <Navigate to="/login" replace />;
}
