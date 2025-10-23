import React, { useEffect, useState } from "react";
import PerformanceChart from "../components/PerformanceChart";

export default function PLDashboard() {
  const [lecturers, setLecturers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [perfData, setPerfData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/lecturers")
      .then(r => r.json())
      .then(setLecturers)
      .catch(() => setLecturers([]));

    fetch("http://localhost:4000/api/classes")
      .then(r => r.json())
      .then(setClasses)
      .catch(() => setClasses([]));

    setAssignments(JSON.parse(localStorage.getItem("class_assignments") || "[]"));

    setPerfData([
      { name: "Week 1", avg: 4.3 },
      { name: "Week 2", avg: 4.4 },
      { name: "Week 3", avg: 4.5 },
      { name: "Week 4", avg: 4.6 },
    ]);
  }, []);

  const [form, setForm] = useState({ lecturer_id: "", class_id: "" });

  const assignClass = (e) => {
    e.preventDefault();
    const lecturer = lecturers.find(l => String(l.id) === form.lecturer_id);
    const cls = classes.find(c => String(c.id) === form.class_id);
    if (!lecturer || !cls) return alert("Please select both fields");

    const newAssign = { id: Date.now(), lecturer_name: lecturer.name, class_name: cls.class_name };
    const updated = [newAssign, ...assignments];
    setAssignments(updated);
    localStorage.setItem("class_assignments", JSON.stringify(updated));
    alert("Class assigned successfully!");
  };

  return (
    <div>
      <h3>Program Leader Dashboard</h3>

      <div className="stat-row">
        <div className="stat">
          <small>Total Lecturers</small>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{lecturers.length}</div>
        </div>
        <div className="stat">
          <small>Total Classes</small>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{classes.length}</div>
        </div>
        <div className="stat">
          <small>Assignments</small>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{assignments.length}</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div>
          <div className="card p-3 mb-3">
            <h6>Assign Class to Lecturer</h6>
            <form onSubmit={assignClass} className="d-flex gap-2 flex-wrap">
              <select className="form-select" value={form.class_id} onChange={e => setForm({ ...form, class_id: e.target.value })}>
                <option value="">Select Class</option>
                {classes.map(c => <option key={c.id} value={c.id}>{c.class_name}</option>)}
              </select>

              <select className="form-select" value={form.lecturer_id} onChange={e => setForm({ ...form, lecturer_id: e.target.value })}>
                <option value="">Select Lecturer</option>
                {lecturers.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>

              <button className="btn btn-primary">Assign</button>
            </form>
          </div>

          <div className="card p-3">
            <h6>Assigned Classes</h6>
            <table className="table">
              <thead><tr><th>Class</th><th>Lecturer</th><th>Date</th></tr></thead>
              <tbody>
                {assignments.length === 0 && (
                  <tr><td colSpan="3" className="small-muted">No assignments yet.</td></tr>
                )}
                {assignments.map(a => (
                  <tr key={a.id}>
                    <td>{a.class_name}</td>
                    <td>{a.lecturer_name}</td>
                    <td>{new Date(a.id).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <PerformanceChart data={perfData} />
          <div className="card p-3 mt-3">
            <h6>Top Performing Lecturers</h6>
            {lecturers.slice(0, 3).map((l, i) => (
              <div key={l.id} className="border-bottom py-2 d-flex justify-content-between">
                <strong>{l.name}</strong>
                <span className="text-warning">{(4.5 - i * 0.1).toFixed(1)}/5</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
