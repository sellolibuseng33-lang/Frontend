import React, { useEffect, useState } from "react";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  useEffect(()=> {
    fetch("http://localhost:4000/api/classes").then(r=>r.json()).then(setClasses).catch(()=>setClasses(JSON.parse(localStorage.getItem("classes")||"[]")));
  }, []);
  return (
    <div>
      <h3>All Classes</h3>
      <div className="card p-3">
        <table className="table">
          <thead><tr><th>Class</th><th>Faculty</th><th>Venue</th><th>Schedule</th></tr></thead>
          <tbody>
            {classes.length===0 && <tr><td colSpan="4" className="small-muted">No classes yet.</td></tr>}
            {classes.map(c=>(
              <tr key={c.id}>
                <td>{c.class_name}</td>
                <td>{c.faculty_name}</td>
                <td>{c.venue}</td>
                <td>{c.scheduled_time || c.scheduledTime || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
