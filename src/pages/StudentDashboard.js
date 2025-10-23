import React, { useEffect, useState } from "react";
import PerformanceChart from "../components/PerformanceChart";

/*
 Student Dashboard:
 - Shows student's classes
 - Shows best performing classes (by avg rating or attendance)
 - Shows a simple timetable grid
 - Shows table of classes
 - Fetches from backend, falls back to localStorage
*/

function fetchJson(url) {
  return fetch(url).then(r => {
    if (!r.ok) throw new Error("Network response not ok");
    return r.json();
  });
}

export default function StudentDashboard() {
  const user = JSON.parse(localStorage.getItem("luct_user") || "null");
  const [classes, setClasses] = useState([]);
  const [reports, setReports] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [perfData, setPerfData] = useState([]);

  useEffect(() => {
    // try backend first, otherwise fallback to localStorage
    Promise.all([
      fetchJson("http://localhost:4000/api/classes").catch(() => JSON.parse(localStorage.getItem("classes")||"[]")),
      fetchJson("http://localhost:4000/api/reports").catch(() => JSON.parse(localStorage.getItem("luct_reports")||"[]")),
      fetchJson("http://localhost:4000/api/ratings").catch(() => JSON.parse(localStorage.getItem("luct_ratings")||"[]"))
    ]).then(([cls, rpts, rts]) => {
      setClasses(cls || []);
      setReports(rpts || []);
      setRatings(rts || []);
      buildPerf(rts || [], rpts || []);
    });
  }, []);

  function avgRatingForClass(subjectId) {
    // compute avg rating for reports that match subject_id
    const rpts = reports.filter(r => r.subject_id === subjectId || r.subject_id === Number(subjectId));
    const relevantRatings = ratings.filter(rt => {
      // ratings are by lecturer; match lecturer id with report lecturer id
      return rpts.some(rr => rr.lecturer_id === rt.lecturer_id);
    });
    if (!relevantRatings.length) return 0;
    return Math.round((relevantRatings.reduce((s,a)=>s+a.rating,0)/relevantRatings.length)*10)/10;
  }

  function bestClasses() {
    return classes
      .map(c => ({ ...c, avg: avgRatingForClass(c.id) }))
      .sort((a,b) => b.avg - a.avg)
      .slice(0,3);
  }

  function buildPerf(ratingsData, reportsData) {
    // create mock weekly perf based on ratings grouped by week (if reports have week)
    const weeks = {};
    (reportsData || []).forEach(r => {
      const w = r.week || (r.date ? r.date : "Week");
      weeks[w] = weeks[w] || { total:0, count:0 };
      const rts = (ratingsData || []).filter(rt => rt.lecturer_id === r.lecturer_id);
      rts.forEach(rt => {
        weeks[w].total += rt.rating;
        weeks[w].count += 1;
      });
    });
    const data = Object.keys(weeks).slice(-6).map((k,i)=>({
      name: k,
      avg: weeks[k].count ? Math.round((weeks[k].total/weeks[k].count)*10)/10 : 0
    }));
    setPerfData(data.length ? data : [
      {name:'Week 1', avg:3.8},
      {name:'Week 2', avg:4.0},
      {name:'Week 3', avg:4.2},
      {name:'Week 4', avg:4.1}
    ]);
  }

  // simple timetable mockup: map classes to weekdays (for demo)
  const weekdays = ["Mon","Tue","Wed","Thu","Fri"];
  const timetable = weekdays.map((d,i) => classes.filter((_, idx) => idx % 5 === i).slice(0,2));

  return (
    <div>
      <h3>Student Dashboard</h3>

      <div className="stat-row">
        <div className="stat">
          <small>Enrolled Classes</small>
          <div style={{fontSize:22, fontWeight:700}}>{classes.length}</div>
        </div>
        <div className="stat">
          <small>Best Class (avg)</small>
          <div style={{fontSize:22, fontWeight:700}}>{bestClasses()[0]?.class_name || "N/A"}</div>
        </div>
        <div className="stat">
          <small>Overall Avg Rating</small>
          <div style={{fontSize:22, fontWeight:700}}>
            {ratings.length ? (Math.round((ratings.reduce((s,a)=>s+a.rating,0)/ratings.length)*10)/10) : "N/A"}
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div>
          <div className="card p-3 mb-3">
            <h6>Your Classes</h6>
            <table className="table">
              <thead>
                <tr><th>Class</th><th>Faculty</th><th>Venue</th><th>Avg Rating</th></tr>
              </thead>
              <tbody>
                {classes.length === 0 && <tr><td colSpan="4" className="small-muted">No classes found.</td></tr>}
                {classes.map(c => (
                  <tr key={c.id}>
                    <td>{c.class_name}</td>
                    <td>{c.faculty_name}</td>
                    <td>{c.venue}</td>
                    <td>{avgRatingForClass(c.id) || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card p-3 mb-3">
            <h6>Top Performing Classes</h6>
            {bestClasses().map(b => (
              <div key={b.id} className="d-flex justify-content-between py-2 border-bottom">
                <div>
                  <strong>{b.class_name}</strong>
                  <div className="small-muted">{b.faculty_name}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontWeight:700}}>{b.avg || "-"}</div>
                  <div className="small-muted">avg rating</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card p-3">
            <h6>Timetable</h6>
            <div className="timetable">
              {timetable.map((col, i) => (
                <div key={i}>
                  <div className="small-muted" style={{marginBottom:6}}>{weekdays[i]}</div>
                  {col.length === 0 && <div className="slot small-muted">No classes</div>}
                  {col.map((cls, idx) => (
                    <div className="slot mb-2" key={idx}>
                      <strong>{cls.class_name}</strong>
                      <div className="small-muted">{cls.venue}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <PerformanceChart data={perfData} />

          <div className="card p-3 mt-3">
            <h6>Recent Reports</h6>
            {reports.slice(0,6).map(r => (
              <div key={r.id} className="border-bottom py-2">
                <div><strong>{r.topic}</strong></div>
                <div className="small-muted">{r.date} • {r.lecturer_name || r.lecturerName}</div>
                <div className="small-muted">Attendance: {r.actual_present || r.actualPresent}/{r.total_registered || r.totalRegistered}</div>
              </div>
            ))}
            {reports.length === 0 && <div className="small-muted">No reports yet.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
