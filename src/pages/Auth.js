import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/*
  Auth.js — Handles Login & Register
  - Talks to backend API (Node.js on http://localhost:4000)
  - Stores current user in localStorage
*/

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  // Toggle between login and register forms
  const toggle = () => {
    setIsLogin(!isLogin);
    setErr("");
    setForm({ name: "", email: "", password: "", role: "student" });
  };

  // handle input change
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ===============================
  // REGISTER (talks to backend API)
  // ===============================
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");

      // store user info
      localStorage.setItem("luct_user", JSON.stringify(form));
      alert("Registration successful!");

      // redirect based on role
      redirectToDashboard(form.role);
    } catch (error) {
      console.error("Register error:", error);
      setErr(error.message);
    }
  };

  // ===============================
  // LOGIN (talks to backend API)
  // ===============================
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("luct_user", JSON.stringify(data));
      alert("Welcome, " + data.name);
      redirectToDashboard(data.role);
    } catch (error) {
      console.error("Login error:", error);
      setErr(error.message);
    }
  };

  // helper to redirect user to correct dashboard
  const redirectToDashboard = (role) => {
    if (role === "student") navigate("/student");
    else if (role === "lecturer") navigate("/lecturer");
    else if (role === "pl") navigate("/pl");
    else if (role === "prl") navigate("/prl");
    else navigate("/");
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{ minHeight: "90vh", background: "#f5f7fb" }}
    >
      <div className="card shadow p-4" style={{ width: 420 }}>
        <h4 className="text-center mb-3">
          {isLogin ? "Login to LUCT System" : "Register New Account"}
        </h4>

        <form onSubmit={isLogin ? handleLogin : handleRegister}>
          {!isLogin && (
            <div className="mb-2">
              <label className="form-label">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
          )}

          <div className="mb-2">
            <label className="form-label">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-2">
            <label className="form-label">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {!isLogin && (
            <div className="mb-3">
              <label className="form-label">Role</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="form-select"
              >
                <option value="student">Student</option>
                <option value="lecturer">Lecturer</option>
                <option value="pl">Program Leader</option>
                <option value="prl">Principal Lecturer</option>
              </select>
            </div>
          )}

          {err && <div className="alert alert-danger py-1">{err}</div>}

          <div className="d-flex justify-content-between align-items-center mt-3">
            <button className="btn btn-primary" type="submit">
              {isLogin ? "Login" : "Register"}
            </button>
            <button
              type="button"
              className="btn btn-link"
              onClick={toggle}
              style={{ textDecoration: "none" }}
            >
              {isLogin ? "Create account" : "Have an account? Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
