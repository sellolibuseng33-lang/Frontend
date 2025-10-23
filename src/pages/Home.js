import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <nav className="navbar navbar-light bg-white shadow-sm">
        <div className="container">
          <a className="navbar-brand" href="/">LUCT Reporting</a>
          <div>
            <Link className="btn btn-outline-primary me-2" to="/auth">Login / Register</Link>
          </div>
        </div>
      </nav>

      <div className="home-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-5">LUCT Lecturer Reporting System</h1>
              <p className="lead">A web platform for students and lecturers to report, monitor, and rate classes at LUCT Faculty.</p>
              <p>
                <Link to="/auth" className="btn btn-primary me-2">Get Started</Link>
                <a href="#features" className="btn btn-outline-secondary">Learn More</a>
              </p>
            </div>
            <div className="col-lg-6 text-center">
              <img src="https://via.placeholder.com/420x260?text=LUCT+Reporting" alt="hero" className="img-fluid rounded shadow-sm"/>
            </div>
          </div>

          <div id="features" className="mt-5">
            <div className="row">
              <div className="col-md-4">
                <div className="card p-3">
                  <h5>Submit Reports</h5>
                  <p className="mb-0">Lecturers can upload weekly lecture reports with attendance and topics.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card p-3">
                  <h5>Student Feedback</h5>
                  <p className="mb-0">Students can file complaints and rate lectures for continuous improvement.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card p-3">
                  <h5>Admin Monitoring</h5>
                  <p className="mb-0">PL/PRL can view reports across courses and add feedback.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <footer className="py-4 text-center">
        <small className="text-muted">LUCT Reporting — Frontend demo</small>
      </footer>
    </div>
  );
}
