import React, { useState, useEffect } from "react";

export default function Reports() {
  const user = JSON.parse(localStorage.getItem("luct_user") || "{}");
  const [reports, setReports] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);

  // For student complaints
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [lecturerId, setLecturerId] = useState("");

  // For lecturer reports
  const [form, setForm] = useState({
    class_id: "",
    subject_id: "",
    week: "",
    topic: "",
    outcomes: "",
    recommendations: "",
    actual_present: "",
    total_registered: "",
  });

  useEffect(() => {
    fetch("http://localhost:4000/api/reports")
      .then(res => res.json())
      .then(setReports)
      .catch(() => setReports(JSON.parse(localStorage.getItem("luct_reports") || "[]")));

    fetch("http://localhost:4000/api/lecturers")
      .then(res => res.json())
      .then(setLecturers)
      .catch(() => setLecturers(JSON.parse(localStorage.getItem("people") || "[]")));

    fetch("http://localhost:4000/api/classes")
      .then(res => res.json())
      .then(setClasses)
      .catch(() => setClasses([]));

    fetch("http://localhost:4000/api/subjects")
      .then(res => res.json())
      .then(setSubjects)
      .catch(() => setSubjects([]));
  }, []);

  // 🔹 Student complaint
  const submitComplaint = async (e) => {
    e.preventDefault();
    if (!lecturerId || !rating) {
      alert("Please select a lecturer and give a rating.");
      return;
    }

    const payload = {
      lecturer_id: lecturerId,
      student_id: user.id,
      rating,
      comment,
    };

    try {
      const res = await fetch("http://localhost:4000/api/ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      await res.json();
      alert("Feedback submitted successfully!");
      setRating(0);
      setComment("");
      setLecturerId("");
    } catch {
      alert("Error submitting feedback.");
    }
  };

  // 🔹 Lecturer report submission
  const submitReport = async (e) => {
    e.preventDefault();
    if (!form.class_id || !form.subject_id || !form.topic) {
      alert("Please complete all required fields.");
      return;
    }

    const payload = {
      lecturer_id: user.id,
      ...form,
      date: new Date().toISOString().split("T")[0],
    };

    try {
      const res = await fetch("http://localhost:4000/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      await res.json();
      alert("Report submitted successfully!");
      setForm({
        class_id: "",
        subject_id: "",
        week: "",
        topic: "",
        outcomes: "",
        recommendations: "",
        actual_present: "",
        total_registered: "",
      });
    } catch {
      alert("Error submitting report.");
    }
  };

  return (
    <div>
      <h3>Reports</h3>

      {/* All reports table */}
      <div className="card p-3 mb-3">
        <h6>All Submitted Reports</h6>
        <table className="table">
          <thead>
            <tr><th>Lecturer</th><th>Subject</th><th>Week</th><th>Topic</th><th>Attendance</th></tr>
          </thead>
          <tbody>
            {reports.length === 0 && (
              <tr><td colSpan="5" className="small-muted">No reports yet.</td></tr>
            )}
            {reports.map((r) => (
              <tr key={r.id}>
                <td>{r.lecturer_name}</td>
                <td>{r.subject_name}</td>
                <td>{r.week}</td>
                <td>{r.topic}</td>
                <td>{r.actual_present}/{r.total_registered}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Lecturer report form */}
      {user.role === "lecturer" && (
        <div className="card p-3">
          <h6>Submit Weekly Report</h6>
          <form onSubmit={submitReport}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Class</label>
                <select
                  className="form-select"
                  value={form.class_id}
                  onChange={(e) => setForm({ ...form, class_id: e.target.value })}
                >
                  <option value="">Select class</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>{c.class_name}</option>
                  ))}
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Subject</label>
                <select
                  className="form-select"
                  value={form.subject_id}
                  onChange={(e) => setForm({ ...form, subject_id: e.target.value })}
                >
                  <option value="">Select subject</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.subject_name}</option>
                  ))}
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Week</label>
                <input
                  className="form-control"
                  value={form.week}
                  onChange={(e) => setForm({ ...form, week: e.target.value })}
                  placeholder="e.g. Week 5"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Topic Covered</label>
                <input
                  className="form-control"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  placeholder="e.g. Network Layers"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Learning Outcomes</label>
                <textarea
                  className="form-control"
                  value={form.outcomes}
                  onChange={(e) => setForm({ ...form, outcomes: e.target.value })}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Recommendations</label>
                <textarea
                  className="form-control"
                  value={form.recommendations}
                  onChange={(e) => setForm({ ...form, recommendations: e.target.value })}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Students Present</label>
                <input
                  type="number"
                  className="form-control"
                  value={form.actual_present}
                  onChange={(e) => setForm({ ...form, actual_present: e.target.value })}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Total Registered</label>
                <input
                  type="number"
                  className="form-control"
                  value={form.total_registered}
                  onChange={(e) => setForm({ ...form, total_registered: e.target.value })}
                />
              </div>
            </div>

            <button className="btn btn-primary">Submit Report</button>
          </form>
        </div>
      )}

      {/* Student complaint form */}
      {user.role === "student" && (
        <div className="card p-3 mt-3">
          <h6>Rate a Lecturer / Submit Complaint</h6>
          <form onSubmit={submitComplaint}>
            <div className="mb-3">
              <label className="form-label">Select Lecturer</label>
              <select
                className="form-select"
                value={lecturerId}
                onChange={(e) => setLecturerId(e.target.value)}
              >
                <option value="">-- choose lecturer --</option>
                {lecturers.map((l) => (
                  <option key={l.id} value={l.id}>{l.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Your Rating</label><br />
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  style={{
                    fontSize: "24px",
                    cursor: "pointer",
                    color: star <= rating ? "#ff79c6" : "#ddd",
                  }}
                >
                  ★
                </span>
              ))}
            </div>

            <div className="mb-3">
              <label className="form-label">Comment / Complaint</label>
              <textarea
                className="form-control"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your comment or complaint here..."
              />
            </div>

            <button className="btn btn-primary">Submit</button>
          </form>
        </div>
      )}
    </div>
  );
}
