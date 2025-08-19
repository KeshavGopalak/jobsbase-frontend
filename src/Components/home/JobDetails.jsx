import { motion } from "framer-motion";
import { NavLink, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navb from "./HomeNav";
import "../../styles/JobDetails.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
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

  // Fetch job details
  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await fetch(`https://7z5574jm-9000.use.devtunnels.ms/jobs/${id}`);
        if (!response.ok) throw new Error("Job not found");
        const data = await response.json();
        setJob(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchJobDetails();
  }, [id]);

  // Save job to localStorage
  const saveJobs = () => {
    const savedJobIds = JSON.parse(localStorage.getItem("savedJobIds")) || [];
    if (!savedJobIds.includes(id)) {
      savedJobIds.push(id);
      localStorage.setItem("savedJobIds", JSON.stringify(savedJobIds));
      alert("Job saved successfully!");
    } else {
      alert("This job is already saved!");
    }
  };

  return (
    <>
      <Navb />
      <main className={`container py-5 job-details-container ${isDarkMode ? "dark-mode" : ""}`}>
        {loading && <div className="d-flex justify-content-center align-items-center" style={{minHeight: '40vh'}}><div className="spinner-border text-primary me-3" role="status"></div><span className="fs-4">Loading...</span></div>}

        {error && <div className="alert alert-danger text-center">{error}</div>}

        {!loading && !error && job && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="card shadow-lg mx-auto p-4 mb-5 bg-body rounded job-details-card"
            style={{ maxWidth: 600 }}
          >
            <header className="mb-4 border-bottom pb-3">
              <h1 className="h3 fw-bold mb-1 text-primary">{job.title}</h1>
              <h2 className="h5 text-secondary mb-2">{job.name}</h2>
              <p className="location mb-1"><i className="bi bi-geo-alt-fill me-2"></i>{job.location}</p>
              {job.salary && <p className="salary fw-semibold text-success mb-0">${job.salary}</p>}
            </header>

            <section className="mb-4">
              <h3 className="h6 text-uppercase text-muted mb-2">Description</h3>
              <p className="job-description mb-0">{job.description}</p>
            </section>

            <section className="mb-4">
              <h3 className="h6 text-uppercase text-muted mb-2">Required Skills</h3>
              {job.skills ? (
                <div className="d-flex flex-wrap gap-2">
                  {job.skills.split(",").map((skill, idx) => (
                    <span key={idx} className="badge bg-info text-dark px-3 py-2 fs-6">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No skills listed</p>
              )}
            </section>

            <div className="d-flex flex-wrap gap-3 justify-content-center mt-4 action-buttons">
              <NavLink to={`/apply/${id}`} className="btn btn-warning px-4 fw-bold shadow-sm">
                <i className="bi bi-lightning-charge-fill me-2"></i>Apply Now
              </NavLink>
              <button
                className="btn btn-outline-primary px-4 fw-bold shadow-sm"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Job link copied to clipboard!");
                }}
                type="button"
              >
                <i className="bi bi-share-fill me-2"></i>Share Job
              </button>
              <button onClick={saveJobs} className="btn btn-outline-success px-4 fw-bold shadow-sm" type="button">
                <i className="bi bi-bookmark-plus-fill me-2"></i>Save Job
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </>
  );
}

export default JobDetails;
