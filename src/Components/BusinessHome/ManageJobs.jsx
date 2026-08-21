import React, { useState, useEffect } from "react";
import { Search, Plus, BriefcaseBusiness } from "lucide-react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import BusinessNavbar from "./BusinessNavbar";
import 'bootstrap/dist/css/bootstrap.min.css';
import { apiFetch } from "../../api.js";

function ManageJobs() {
  const businessId = JSON.parse(localStorage.getItem("id") || "null");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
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
        if (!businessId) throw new Error("Business account not found. Please sign in again.");
        const response = await apiFetch(`/jobs?businessId=${encodeURIComponent(businessId)}`);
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
  }, [businessId]);

  const visibleJobs = jobs.filter((job) => `${job.title} ${job.location} ${job.description}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <BusinessNavbar />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div><span className="jobs-kicker"><BriefcaseBusiness size={14} /> Hiring workspace</span><h1 className="display-5 fw-bold mt-2 mb-2">Manage Jobs</h1><p className="lead text-secondary mb-0">Review and manage the roles posted by your business.</p></div>
          <NavLink to="/business/post-job" className="btn btn-primary"><Plus size={16} className="me-1" /> Post a job</NavLink>
        </div>

        {!loading && jobs.length > 0 && <div className="jobs-toolbar mb-4"><div className="jobs-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search your job postings" /></div><span className="text-secondary small">{visibleJobs.length} of {jobs.length} roles</span></div>}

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

        {!loading && visibleJobs.length === 0 && (
          <div className="text-center">
            <i className="bi bi-briefcase display-1 text-muted mb-3"></i>
            <p className="fs-4 text-muted">{jobs.length ? "No jobs match your search." : "You are not hiring for anything yet."}</p>
            <NavLink to="/business/post-job" className="btn btn-primary">
              Post Your First Job
            </NavLink>
          </div>
        )}

        {!loading && visibleJobs.length > 0 && (
          <div className="row g-4">
            {visibleJobs.map((job, index) => (
              <div key={job._id} className="col-lg-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card shadow-sm h-100 border-0"
                >
                  <div className="card-body d-flex flex-column p-4">
                    <header className="mb-3">
                      <h3 className="card-title h5 fw-bold text-primary mb-2">{job.title}</h3>
                      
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
