import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../../styles/Report.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navb from "./HomeNav";

function Report() {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:9000";
  const [formData, setFormData] = useState({
    activityType: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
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

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.activityType || !formData.description.trim()) {
      setError("Please fill out all fields.");
      return;
    }

    setSubmitting(true);
    
    try {
      const response = await fetch(`${API_URL}/reports`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reporterId: JSON.parse(localStorage.getItem("id") || "null"), subject: formData.activityType, description: formData.description }) });
      if (!response.ok) throw new Error("Could not submit report");
      setSubmitted(true); setError("");
    } catch (submitError) { setError(submitError.message); }
    finally { setSubmitting(false); }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({ activityType: "", description: "" });
    setError("");
  };

  return (
    <>
      <Navb />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <h1 className="display-5 fw-bold text-primary mb-3">Report Wrongful Activities</h1>
          <p className="lead text-secondary">Help us maintain a safe and professional environment</p>
        </motion.header>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {!submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="card shadow-lg bg-body rounded"
              >
                <div className="card-body p-5">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <label htmlFor="activityType" className="form-label fw-semibold">
                        <i className="bi bi-exclamation-triangle-fill me-2 text-warning"></i>
                        Type of Activity
                      </label>
                      <select
                        id="activityType"
                        name="activityType"
                        className="form-select form-select-lg"
                        value={formData.activityType}
                        onChange={handleChange}
                        required
                      >
                        <option value="">-- Select activity type --</option>
                        <option value="spam">Spam</option>
                        <option value="harassment">Harassment</option>
                        <option value="fraud">Fraud</option>
                        <option value="copyright">Copyright Violation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="mb-4">
                      <label htmlFor="description" className="form-label fw-semibold">
                        <i className="bi bi-chat-text-fill me-2 text-info"></i>
                        Description
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        rows="6"
                        className="form-control form-control-lg"
                        placeholder="Describe the wrongful activity in detail..."
                        value={formData.description}
                        onChange={handleChange}
                        required
                      ></textarea>
                      <div className="form-text">
                        Please provide as much detail as possible to help us investigate.
                      </div>
                    </div>

                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="alert alert-danger"
                      >
                        <i className="bi bi-exclamation-triangle-fill me-2"></i>
                        {error}
                      </motion.div>
                    )}

                    <div className="d-grid gap-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="btn btn-danger btn-lg fw-bold shadow-sm"
                        disabled={submitting}
                      >
                        {submitting ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Submitting Report...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-flag-fill me-2"></i>
                            Submit Report
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="card shadow-lg bg-body rounded text-center"
              >
                <div className="card-body p-5">
                  <div className="text-success mb-4">
                    <i className="bi bi-check-circle-fill" style={{ fontSize: '4rem' }}></i>
                  </div>
                  <h3 className="h4 fw-bold text-success mb-3">Thank you!</h3>
                  <p className="text-secondary mb-4">
                    Your report has been submitted successfully. We will review it shortly and take appropriate action.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={resetForm}
                    className="btn btn-primary fw-bold shadow-sm"
                  >
                    Submit Another Report
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default Report;
