import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Dashboard from "./pages/Dashboard";
import TicketsList from "./pages/Tickets/TicketsList";
import Tickets from "./pages/Tickets";
import AdminTickets from "./pages/Admin/AdminTickets"; // ✅ new import
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <div className="app-root">
      <Routes>
        {/* === Public routes === */}
        <Route path="/" element={<Landing />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/signup" element={<Signup />} />

        {/* === User routes === */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/tickets"
          element={
            <ProtectedRoute>
              <Layout>
                <TicketsList />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/tickets/:id"
          element={
            <ProtectedRoute>
              <Layout>
                <Tickets />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* === Admin routes === */}
        <Route
          path="/admin/tickets"
          element={
            <ProtectedAdminRoute>
              <Layout>
                <AdminTickets />
              </Layout>
            </ProtectedAdminRoute>
          }
        />

        {/* === Fallback === */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#111",
            color: "#fff",
            border: "1px solid rgba(0,255,174,0.2)",
          },
        }}
      />
    </div>
  );
}
