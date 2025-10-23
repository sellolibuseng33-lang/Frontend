import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import StudentDashboard from "./pages/StudentDashboard";
import LecturerDashboard from "./pages/LecturerDashboard";
import PLDashboard from "./pages/PLDashboard";
import PRLDashboard from "./pages/PRLDashboard";
import Reports from "./pages/Reports";
import Complaints from "./pages/Complaints";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Classes from "./pages/Classes";

function AppLayout({ children }) {
  return (
    <div className="d-flex app-layout">
      <Sidebar />
      <div className="content-area flex-grow-1">
        <Navbar />
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

// simple auth helpers (frontend-only)
const getAuth = () => JSON.parse(localStorage.getItem("luct_user") || "null");

function Protected({ children, roles }) {
  const user = getAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return <AppLayout>{children}</AppLayout>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />

      <Route
        path="/student"
        element={
          <Protected roles={["student"]}>
            <StudentDashboard />
          </Protected>
        }
      />
      <Route
        path="/lecturer"
        element={
          <Protected roles={["lecturer"]}>
            <LecturerDashboard />
          </Protected>
        }
      />
      <Route
        path="/pl"
        element={
          <Protected roles={["pl"]}>
            <PLDashboard />
          </Protected>
        }
      />
      <Route
        path="/prl"
        element={
          <Protected roles={["prl"]}>
            <PRLDashboard />
          </Protected>
        }
      />

      <Route
        path="/reports"
        element={
          <Protected>
            <Reports />
          </Protected>
        }
      />
      <Route
        path="/complaints"
        element={
          <Protected>
            <Complaints />
          </Protected>
        }
      />

      <Route path="/classes" element={
  <Protected>
    <Classes />
  </Protected>
}/>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
