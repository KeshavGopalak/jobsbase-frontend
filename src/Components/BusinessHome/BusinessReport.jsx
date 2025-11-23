import React, { useState, useEffect } from "react";
import BusinessNavbar from "../BusinessHome/BusinessNavbar.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

function BusinessReport() {
  const [reportType, setReportType] = useState("");
  const [details, setDetails] = useState("");
  const [priority, setPriority] = useState("medium");
  const [contactEmail, setContactEmail] = useState("");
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

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Report Type: ${reportType}\nPriority: ${priority}\nContact: ${contactEmail}\nDetails: ${details}`);
    
    // Reset form
    setReportType("");
    setDetails("");
    setPriority("medium");
    setContactEmail("");
  };

  const reportTypes = [
    { value: "fraud", label: "Fraudulent Job Posting", icon: "bi-exclamation-triangle" },
    { value: "harassment", label: "Harassment", icon: "bi-shield-exclamation" },
    { value: "scam", label: "Scam or Phishing", icon: "bi-bug" },
    { value: "spam", label: "Spam Content", icon: "bi-envelope-x" },
    { value: "fake-profile", label: "Fake Profile", icon: "bi-person-x" },
    { value: "other", label: "Other", icon: "bi-three-dots" }
  ];

  return (
    <>
      <BusinessNavbar />
      <main className={`py-5 ${isDarkMode ? "dark-mode" : ""}`} style={{ 
        backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        minHeight: '100vh'
      }}>
        <div className="container">
          {/* Header */}
          <div className="text-center mb-4">
            <div className="card shadow-lg mx-auto p-4 bg-body rounded" style={{ maxWidth: 600 }}>
              <h1 className="h3 fw-bold mb-3 text-primary">
                <i className="bi bi-flag-fill me-2"></i>Report Issues
              </h1>
              <p className="text-secondary mb-0">
                Help us maintain a safe and professional environment
              </p>
            </div>
          </div>

          {/* Report Form */}
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="card shadow-lg border-0 bg-body rounded">
                <div className="card-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                      {/* Report Type Selection */}
                      <div className="col-12">
                        <label className="form-label fw-semibold text-secondary mb-3">
                          <i className="bi bi-list-check me-2"></i>What would you like to report? *
                        </label>
                        <div className="row g-3">
                          {reportTypes.map((type) => (
                            <div key={type.value} className="col-12 col-md-6">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  name="reportType"
                                  id={type.value}
                                  value={type.value}
                                  checked={reportType === type.value}
                                  onChange={(e) => setReportType(e.target.value)}
                                  required
                                />
                                <label className="form-check-label w-100" htmlFor={type.value}>
                                  <div className="card border-2 h-100" style={{
                                    borderColor: reportType === type.value ? '#0d6efd' : '#dee2e6',
                                    backgroundColor: reportType === type.value ? '#e7f3ff' : 'transparent'
                                  }}>
                                    <div className="card-body p-3">
                                      <i className={`${type.icon} fs-4 text-primary mb-2 d-block`}></i>
                                      <div className="fw-semibold">{type.label}</div>
                                    </div>
                                  </div>
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Priority Level */}
                      <div className="col-12 col-md-6">
                        <label htmlFor="priority" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-speedometer2 me-2"></i>Priority Level
                        </label>
                        <select
                          id="priority"
                          className="form-select form-select-lg"
                          value={priority}
                          onChange={(e) => setPriority(e.target.value)}
                        >
                          <option value="low">🟢 Low - General concern</option>
                          <option value="medium">🟡 Medium - Needs attention</option>
                          <option value="high">🔴 High - Urgent issue</option>
                          <option value="critical">⚠️ Critical - Immediate action needed</option>
                        </select>
                      </div>

                      {/* Contact Email */}
                      <div className="col-12 col-md-6">
                        <label htmlFor="contactEmail" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-envelope me-2"></i>Contact Email
                        </label>
                        <input
                          type="email"
                          id="contactEmail"
                          className="form-control form-control-lg"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="your@email.com"
                        />
                        <div className="form-text">
                          Optional - for follow-up communication
                        </div>
                      </div>

                      {/* Details */}
                      <div className="col-12">
                        <label htmlFor="details" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-chat-square-text me-2"></i>Detailed Description *
                        </label>
                        <textarea
                          id="details"
                          className="form-control"
                          value={details}
                          onChange={(e) => setDetails(e.target.value)}
                          placeholder="Please provide as much detail as possible about the issue, including:
• What happened?
• When did it occur?
• Who was involved?
• Any relevant links or usernames
• Screenshots or evidence (describe if you have any)"
                          required
                          rows={6}
                          style={{ resize: 'vertical' }}
                        />
                        <div className="form-text">
                          Minimum 20 characters required. The more details you provide, the better we can help.
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="col-12">
                        <div className="border-top pt-4">
                          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                            <button 
                              type="submit" 
                              className="btn btn-warning px-4 py-2 fw-bold shadow-sm"
                              disabled={!reportType || details.length < 20}
                            >
                              <i className="bi bi-send-fill me-2"></i>Submit Report
                            </button>
                            <button 
                              type="button" 
                              className="btn btn-outline-primary px-4 py-2 fw-bold shadow-sm"
                              onClick={() => {
                                setReportType("");
                                setDetails("");
                                setPriority("medium");
                                setContactEmail("");
                              }}
                            >
                              <i className="bi bi-arrow-clockwise me-2"></i>Clear Form
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Information Card */}
              <div className="card shadow-lg border-0 bg-body rounded mt-4">
                <div className="card-header border-bottom">
                  <h5 className="fw-bold mb-0 text-primary">
                    <i className="bi bi-info-circle-fill me-2"></i>Important Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-12 col-md-4">
                      <div className="text-center p-3">
                        <i className="bi bi-clock-fill text-primary fs-3 mb-2 d-block"></i>
                        <h6 className="fw-bold">Response Time</h6>
                        <p className="small text-muted mb-0">We typically respond within 24-48 hours</p>
                      </div>
                    </div>
                    <div className="col-12 col-md-4">
                      <div className="text-center p-3">
                        <i className="bi bi-shield-check text-primary fs-3 mb-2 d-block"></i>
                        <h6 className="fw-bold">Confidential</h6>
                        <p className="small text-muted mb-0">Your report is handled with strict confidentiality</p>
                      </div>
                    </div>
                    <div className="col-12 col-md-4">
                      <div className="text-center p-3">
                        <i className="bi bi-telephone-fill text-primary fs-3 mb-2 d-block"></i>
                        <h6 className="fw-bold">Emergency</h6>
                        <p className="small text-muted mb-0">For urgent safety issues, contact us immediately</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default BusinessReport;
