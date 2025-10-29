import React from "react";
import { Navigate } from "react-router-dom";
import { getSession } from "../utils/auth";

export default function ProtectedAdminRoute({ children }) {
  const session = getSession();

  if (!session || session.role !== "admin") {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
}
