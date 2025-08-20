import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BusinessNavbar from "./BusinessNavbar";
import 'bootstrap/dist/css/bootstrap.min.css';

async function jobRegi(event) {
  event.preventDefault();

  const title = event.target[0].value;
  const name = localStorage.getItem("id");
  const location = event.target[2].value;
  const description = event.target[3].value;
  const skills = event.target[4].value;
  const salary = event.target[5].value || "";

  try {
    const response = await fetch("https://7z5574jm-9000.use.devtunnels.ms/jobregi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, name, location, description, skills, salary }),
    });

    const data = await response.json();
    console.log(data);
    
    if (response.ok) {
      alert("Job posted successfully!");
      event.target.reset();
    } else {
      alert("Job posting failed: " + data.message);
    }
  } catch (error) {
    console.error("Job posting error:", error);
    alert("An error occurred while posting the job.");
  }
}

function PostJob() {
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dark mode observer
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (event) => {
    setIsSubmitting(true);
    await jobRegi(event);
    setIsSubmitting(false);
  };

  return (
    <>
      <BusinessNavbar />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold text-primary">Post a New Job</h1>
          <p className="lead text-secondary">Share new opportunities with talented job seekers</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="card shadow-lg mx-auto p-4 bg-body rounded"
          style={{ maxWidth: 600 }}
        >
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="form-label fw-semibold">
                <i className="bi bi-briefcase-fill me-2 text-primary"></i>
                Job Title
              </label>
              <input 
                type="text" 
                className="form-control form-control-lg" 
                placeholder="e.g., Frontend Developer" 
                required 
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                <i className="bi bi-building me-2 text-primary"></i>
                Company Name
              </label>
              <input 
                type="text" 
                className="form-control form-control-lg" 
                placeholder="e.g., JobsBase Inc." 
                required 
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                <i className="bi bi-geo-alt-fill me-2 text-primary"></i>
                Location
              </label>
              <input 
                type="text" 
                className="form-control form-control-lg" 
                placeholder="e.g., Remote / New York" 
                required 
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                <i className="bi bi-card-text me-2 text-primary"></i>
                Job Description
              </label>
              <textarea 
                className="form-control" 
                placeholder="Briefly describe the job role, responsibilities, and requirements..." 
                rows="5" 
                required
              ></textarea>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                <i className="bi bi-tools me-2 text-primary"></i>
                Required Skills
              </label>
              <input 
                type="text" 
                className="form-control form-control-lg" 
                placeholder="e.g., React, Node.js, UI/UX (comma-separated)" 
                required 
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                <i className="bi bi-currency-dollar me-2 text-success"></i>
                Salary Range <span className="text-muted">(Optional)</span>
              </label>
              <input 
                type="number" 
                className="form-control form-control-lg" 
                placeholder="e.g., 60000" 
              />
            </div>

            <div className="d-grid">
              <button 
                type="submit" 
                className="btn btn-warning btn-lg fw-bold shadow-sm"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Posting Job...
                  </>
                ) : (
                  <>
                    <i className="bi bi-plus-circle-fill me-2"></i>
                    Post Job
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </main>
    </>
  );
}

export default PostJob;