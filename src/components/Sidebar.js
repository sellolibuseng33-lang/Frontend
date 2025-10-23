import React from "react";

import { NavLink, useNavigate } from "react-router-dom";

const getAuth = () => JSON.parse(localStorage.getItem("luct_user") || "null");

export default function Sidebar() {
  const user = getAuth();
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("luct_user");
    navigate("/");
  };

  return (
    <aside className="sidebar p-3">
      <div className="logo">LUCT Reporting</div>

      


      <nav className="mt-3">
        <NavLink to="/reports"   className="nav-link">Reports</NavLink>
        <NavLink to="/complaints" className="nav-link">Complaints</NavLink>
        <NavLink to="/classes" className="nav-link">Classes</NavLink>

        {user?.role === "student" && <NavLink to="/student" className="nav-link">Student Dashboard</NavLink>}
        {user?.role === "lecturer" && <NavLink to="/lecturer" className="nav-link">Lecturer Dashboard</NavLink>}
        {user?.role === "pl" && <NavLink to="/pl" className="nav-link">Program Leader</NavLink>}
        {user?.role === "prl" && <NavLink to="/prl" className="nav-link">Principal Lecturer</NavLink>}
      </nav>

      <div className="mt-auto text-white-50 small">
        {user ? `Signed in as ${user.name} (${user.role})` : "Not signed in"}
        <div className="mt-2">
          <button className="btn btn-sm btn-light" onClick={logout}>Logout</button>
        </div>
      </div>
    </aside>
  );
}
