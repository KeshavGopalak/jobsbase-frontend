import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import BusinessNavbar from "./BusinessNavbar";
import "../../styles/managejobs.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(`https://7z5574jm-9000.use.devtunnels.ms/jobs/`);
        if (!response.ok) throw new Error("Jobs not found");
        const data = await response.json();
        setJobs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <>
      <BusinessNavbar />
      <div className="container py-5">
        <h2 className="fw-bold">Manage Jobs</h2>

        {loading && (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '30vh' }}>
            <div className="spinner-border text-primary me-3" role="status"></div>
            <span className="fs-5">Loading jobs...</span>
          </div>
        )}

        {error && <div className="alert alert-danger text-center">{error}</div>}

        {!loading && jobs.length === 0 && <p className="text-center text-muted">No jobs found.</p>}

        <div className="job-list">
          {jobs.map(job => (
            <div key={job.id} className="job-card">
              <div className="card-body">
                <h3 className="card-title">{job.title}</h3>
                <p className="card-text">{job.description}</p>
                <NavLink to={`/business/manage-applicants/${job.id}`} className="btn btn-outline-primary mt-auto">
                  <i className="bi bi-people-fill me-2"></i>View Applicants
                </NavLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ManageJobs;
