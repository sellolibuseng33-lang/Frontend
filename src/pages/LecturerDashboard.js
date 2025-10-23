import React, { useEffect, useState } from "react";
import PerformanceChart from "../components/PerformanceChart";

export default function LecturerDashboard() {
  const user = JSON.parse(localStorage.getItem("luct_user") || "null");
  const [classes, setClasses] = useState([]);
  const [reports, setReports] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [perfData, setPerfData] = useState([]);

  useEffect(() => {
    // Load data
    fetch("http://localhost:4000/api/classes")
      .then(r => r.json())
      .then(setClasses)
      .catch(() => setClasses(JSON.parse(localStorage.getItem("classes") || "[]")));

    fetch("http://localhost:4000/api/reports")
      .then(r => r.json())
      .then(data => setReports(data.filter(r => r.lecturer_id === user?.id)))
      .catch(() => setReports([]));

    fetch(`http://localhost:4000/api/ratings/lecturer/${user?.id}`)
      .then(r => r.json())
      .then(setFeedback)
      .catch(() => setFeedback(JSON.parse(localStorage.getItem("luct_ratings") || "[]")));

    // Mock performance data if backend not ready
    setPerfData([
      { name: "Week 1", avg: 4.2 },
      { name: "Week 2", avg: 4.5 },
      { name: "Week 3", avg: 4.0 },
      { name: "Week 4", avg: 4.3 },
    ]);
  }, [user?.id]);

  return (
    <div>
      <h3>Lecturer Dashboard</h3>

      {/* Stat Cards */}
      <div className="stat-row">
        <div className="stat">
          <small>Your Classes</small>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{classes.length}</div>
        </div>
        <div className="stat">
          <small>Reports Submitted</small>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{reports.length}</div>
        </div>
        <div className="stat">
          <small>Student Feedbacks</small>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{feedback.length}</div>
        </div>
      </div>

      {/* Grid layout */}
      <div className="dashboard-grid">
        <div>
          {/* Classes */}
          <div className="card p-3 mb-3">
            <h6>Your Assigned Classes</h6>
            <table className="table">
              <thead>
                <tr><th>Class</th><th>Venue</th><th>Schedule</th></tr>
              </thead>
              <tbody>
                {classes.length === 0 && (
                  <tr><td colSpan="3" className="small-muted">No classes assigned.</td></tr>
                )}
                {classes.map(c => (
                  <tr key={c.id}>
                    <td>{c.class_name}</td>
                    <td>{c.venue}</td>
                    <td>{c.scheduled_time || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Reports */}
          <div className="card p-3">
            <h6>Recent Reports</h6>
            {reports.length === 0 && <div className="small-muted">No reports yet.</div>}
            {reports.map(r => (
              <div key={r.id} className="border-bottom py-2">
                <strong>{r.topic}</strong>
                <div className="small-muted">{r.date} • Attendance: {r.actual_present}/{r.total_registered}</div>
                <div className="small-muted">Recommendations: {r.recommendations}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart + Feedback */}
        <div>
          <PerformanceChart data={perfData} />

          <div className="card p-3 mt-3">
            <h6>Recent Student Feedback</h6>
            {feedback.length === 0 && <div className="small-muted">No feedback yet.</div>}
            {feedback.slice(0, 6).map(f => (
              <div key={f.id} className="border-bottom py-2">
                <strong>{f.student_name || "Student"}</strong>
                <div className="small-muted">Rating: {f.rating}/5</div>
                <div>{f.comment}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
