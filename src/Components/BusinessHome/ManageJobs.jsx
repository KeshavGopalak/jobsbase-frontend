import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import BusinessNavbar from "./BusinessNavbar";
import 'bootstrap/dist/css/bootstrap.min.css';

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );

  // Dark mode observer
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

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
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold text-primary">Manage Jobs</h1>
          <p className="lead text-secondary">View and manage all your job postings</p>
        </div>

        {loading && (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '40vh' }}>
            <div className="spinner-border text-primary me-3" role="status"></div>
            <span className="fs-4">Loading jobs...</span>
          </div>
        )}

        {error && (
          <div className="alert alert-danger text-center">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        )}

        {!loading && jobs.length === 0 && (
          <div className="text-center">
            <i className="bi bi-briefcase display-1 text-muted mb-3"></i>
            <p className="fs-4 text-muted">No jobs found.</p>
            <NavLink to="/business/post-job" className="btn btn-primary">
              Post Your First Job
            </NavLink>
          </div>
        )}

        {!loading && jobs.length > 0 && (
          <div className="row g-4">
            {jobs.map((job, index) => (
              <div key={job.id} className="col-lg-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card shadow-sm h-100 border-0"
                >
                  <div className="card-body d-flex flex-column p-4">
                    <header className="mb-3">
                      <h3 className="card-title h5 fw-bold text-primary mb-2">{job.title}</h3>
                      <p className="text-secondary mb-1">
                        <i className="bi bi-building me-2"></i>
                        {job.name || "Company Name"}
                      </p>
                      {job.location && (
                        <p className="text-secondary mb-0">
                          <i className="bi bi-geo-alt me-2"></i>
                          {job.location}
                        </p>
                      )}
                    </header>
                    
                    <div className="flex-grow-1 mb-3">
                      <p className="card-text text-truncate" style={{ maxHeight: '3rem', overflow: 'hidden' }}>
                        {job.description}
                      </p>
                    </div>

                    {job.salary && (
                      <p className="fw-semibold text-success mb-3">
                        <i className="bi bi-currency-dollar me-2"></i>
                        ${job.salary}
                      </p>
                    )}

                    <div className="d-flex gap-2 mt-auto">
                      <NavLink 
                        to={`/business/manage-applicants/${job._id}`} 
                        className="btn btn-primary flex-fill"
                      >
                        <i className="bi bi-people-fill me-2"></i>
                        View Applicants
                      </NavLink>
                      <button className="btn btn-outline-secondary">
                        <i className="bi bi-three-dots-vertical"></i>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default ManageJobs;