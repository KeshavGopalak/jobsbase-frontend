import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BusinessNavbar from "../BusinessHome/BusinessNavbar.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';

function ManageApplicants() {
  const { id } = useParams();
  const [applicantData, setApplicantData] = useState(null);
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
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(`https://7z5574jm-9000.use.devtunnels.ms/jobs_business/${id}`);
        if (!response.ok) throw new Error("Applicant data not found");
        const data = await response.json();
        setApplicantData(data);
      } catch (error) {
        setError(error.message);
        console.error("Failed to fetch applicant data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  return (
    <>
      <BusinessNavbar />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <div className="text-center mb-4">
          <h1 className="display-5 fw-bold text-primary">Manage Applicants</h1>
          <p className="text-secondary">Job ID: {id}</p>
        </div>

        {loading && (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '40vh' }}>
            <div className="spinner-border text-primary me-3" role="status"></div>
            <span className="fs-4">Loading applicant data...</span>
          </div>
        )}

        {error && (
          <div className="alert alert-danger text-center">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        )}

        {!loading && !error && applicantData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="card shadow-lg mx-auto p-4 mb-5 bg-body rounded"
            style={{ maxWidth: 800 }}
          >
            <header className="mb-4 border-bottom pb-3">
              <h2 className="h3 fw-bold mb-1 text-primary">{applicantData.title}</h2>
              <h3 className="h5 text-secondary mb-2">{applicantData.name}</h3>
              <p className="mb-1">
                <i className="bi bi-geo-alt-fill me-2 text-primary"></i>
                {applicantData.location}
              </p>
              {applicantData.salary && (
                <p className="fw-semibold text-success mb-0">
                  <i className="bi bi-currency-dollar me-2"></i>
                  ${applicantData.salary} USD
                </p>
              )}
            </header>

            <section className="mb-4">
              <h4 className="h6 text-uppercase text-muted mb-2">Description</h4>
              <p className="mb-0">{applicantData.description}</p>
            </section>

            <section className="mb-4">
              <h4 className="h6 text-uppercase text-muted mb-2">Required Skills</h4>
              {applicantData.skills ? (
                <div className="d-flex flex-wrap gap-2">
                  {applicantData.skills.split(",").map((skill, idx) => (
                    <span key={idx} className="badge bg-info text-dark px-3 py-2 fs-6">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No skills listed</p>
              )}
            </section>

            <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
              <button className="btn btn-success px-4 fw-bold shadow-sm">
                <i className="bi bi-check-circle-fill me-2"></i>View Applications
              </button>
              <button className="btn btn-outline-primary px-4 fw-bold shadow-sm">
                <i className="bi bi-pencil-fill me-2"></i>Edit Job
              </button>
              <button className="btn btn-outline-danger px-4 fw-bold shadow-sm">
                <i className="bi bi-trash-fill me-2"></i>Delete Job
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </>
  );
}

export default ManageApplicants;