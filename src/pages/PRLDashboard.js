import React, { useEffect, useState } from "react";
import PerformanceChart from "../components/PerformanceChart";

export default function PRLDashboard() {
  const [reports, setReports] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [perfData, setPerfData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/reports").then(r=>r.json()).then(setReports).catch(()=>setReports([]));
    fetch("http://localhost:4000/api/ratings").then(r=>r.json()).then(setRatings).catch(()=>setRatings([]));

    setPerfData([
      { name: "Week 1", avg: 4.1 },
      { name: "Week 2", avg: 4.4 },
      { name: "Week 3", avg: 4.3 },
      { name: "Week 4", avg: 4.5 },
    ]);
  }, []);

  const lecturerPerformance = () => {
    const map = {};
    ratings.forEach(r => {
      map[r.lecturer_name] = map[r.lecturer_name] || { total: 0, count: 0 };
      map[r.lecturer_name].total += r.rating;
      map[r.lecturer_name].count += 1;
    });
    return Object.entries(map)
      .map(([name, { total, count }]) => ({
        name,
        avg: Math.round((total / count) * 10) / 10,
      }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 5);
  };

  return (
    <div>
      <h3>Principal Lecturer Dashboard</h3>

      <div className="stat-row">
        <div className="stat">
          <small>Total Reports</small>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{reports.length}</div>
        </div>
        <div className="stat">
          <small>Total Feedback</small>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{ratings.length}</div>
        </div>
        <div className="stat">
          <small>Lecturer Avg</small>
          <div style={{ fontSize: 22, fontWeight: 700 }}>
            {ratings.length
              ? (Math.round((ratings.reduce((s, a) => s + a.rating, 0) / ratings.length) * 10) / 10)
              : "N/A"}
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div>
          <div className="card p-3 mb-3">
            <h6>Lecturer Performance Summary</h6>
            <table className="table">
              <thead><tr><th>Lecturer</th><th>Avg Rating</th></tr></thead>
              <tbody>
                {lecturerPerformance().map((l, i) => (
                  <tr key={i}>
                    <td>{l.name}</td>
                    <td>{l.avg}</td>
                  </tr>
                ))}
                {lecturerPerformance().length === 0 && (
                  <tr><td colSpan="2" className="small-muted">No performance data.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="card p-3">
            <h6>Recent Reports</h6>
            {reports.slice(0, 5).map(r => (
              <div key={r.id} className="border-bottom py-2">
                <strong>{r.topic}</strong>
                <div className="small-muted">{r.lecturer_name} • {r.date}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <PerformanceChart data={perfData} />

          <div className="card p-3 mt-3">
            <h6>Overall Feedback Comments</h6>
            {ratings.slice(0, 5).map((r, i) => (
              <div key={i} className="border-bottom py-2">
                <div><strong>{r.lecturer_name}</strong> — <span className="text-warning">{r.rating}/5</span></div>
                <div>{r.comment}</div>
              </div>
            ))}
            {ratings.length === 0 && <div className="small-muted">No comments available.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
