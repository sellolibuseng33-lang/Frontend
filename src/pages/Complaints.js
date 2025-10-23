import React, { useEffect, useState } from "react";

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);

  // load complaints from the ratings table
  useEffect(() => {
    fetch("http://localhost:4000/api/ratings")
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch((err) => console.error("Error loading complaints:", err));
  }, []);

  return (
    <div>
      <h3>All Student Complaints & Feedback</h3>
      <div className="card p-3 mt-3">
        {complaints.length === 0 && (
          <div className="text-muted">No complaints or feedback yet.</div>
        )}
        {complaints.map((c) => (
          <div key={c.id} className="border-bottom py-2">
            <strong>{c.student_name || "Anonymous"}</strong> →{" "}
            <span className="text-primary">{c.lecturer_name}</span>
            <br />
            <span className="text-warning">Rating: {c.rating}/5</span>
            <p className="mb-1">{c.comment}</p>
            <small className="text-muted">
              {new Date(c.created_at).toLocaleString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}
