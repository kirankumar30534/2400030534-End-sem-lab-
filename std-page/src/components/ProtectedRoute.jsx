import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ isAuth, children }) {
  if (!isAuth) {
    // If not auth, redirect to login
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;
