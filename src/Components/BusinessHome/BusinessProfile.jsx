import React, { useState, useEffect } from "react";
import BusinessNavbar from "../BusinessHome/BusinessNavbar.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

function BusinessProfile() {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:9000";
  const [profile, setProfile] = useState({
    companyName: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    description: "",
  });
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );

  useEffect(() => {
    const id = JSON.parse(localStorage.getItem("id") || "null");
    if (!id) return;
    fetch(`${API_URL}/getuserprofile?userId=${id}`).then((response) => response.json()).then((data) => setProfile({ companyName: data.firstname || "", email: data.email || "", phone: data.phone || "", address: data.address || "", website: data.website || "", description: data.description || "" })).catch(() => {});
  }, []);

  // Dark mode observer
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const id = JSON.parse(localStorage.getItem("id") || "null");
    const response = await fetch(`${API_URL}/userprofile`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: id, firstname: profile.companyName, email: profile.email, phone: profile.phone, address: profile.address, website: profile.website, description: profile.description }) });
    if (!response.ok) alert("Profile update failed");
  };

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
                <i className="bi bi-building-fill-gear me-2"></i>Manage Profile
              </h1>
              <p className="text-secondary mb-0">
                Update your company information and business details
              </p>
            </div>
          </div>

          {/* Profile Form */}
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="card shadow-lg border-0 bg-body rounded">
                <div className="card-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                      {/* Company Name */}
                      <div className="col-12">
                        <label htmlFor="companyName" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-building me-2"></i>Company Name *
                        </label>
                        <input
                          type="text"
                          id="companyName"
                          name="companyName"
                          className="form-control form-control-lg"
                          value={profile.companyName}
                          onChange={handleChange}
                          placeholder="Your company name"
                          required
                        />
                      </div>

                      {/* Email and Phone */}
                      <div className="col-12 col-md-6">
                        <label htmlFor="email" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-envelope me-2"></i>Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="form-control form-control-lg"
                          value={profile.email}
                          onChange={handleChange}
                          placeholder="example@company.com"
                          required
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label htmlFor="phone" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-telephone me-2"></i>Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          className="form-control form-control-lg"
                          value={profile.phone}
                          onChange={handleChange}
                          placeholder="(123) 456-7890"
                        />
                      </div>

                      {/* Address */}
                      <div className="col-12">
                        <label htmlFor="address" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-geo-alt me-2"></i>Address
                        </label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          className="form-control form-control-lg"
                          value={profile.address}
                          onChange={handleChange}
                          placeholder="Company address"
                        />
                      </div>

                      {/* Website */}
                      <div className="col-12">
                        <label htmlFor="website" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-globe me-2"></i>Website
                        </label>
                        <input
                          type="url"
                          id="website"
                          name="website"
                          className="form-control form-control-lg"
                          value={profile.website}
                          onChange={handleChange}
                          placeholder="https://yourcompany.com"
                        />
                      </div>

                      {/* Description */}
                      <div className="col-12">
                        <label htmlFor="description" className="form-label fw-semibold text-secondary">
                          <i className="bi bi-card-text me-2"></i>Company Description
                        </label>
                        <textarea
                          id="description"
                          name="description"
                          className="form-control"
                          value={profile.description}
                          onChange={handleChange}
                          placeholder="Brief description about your company, services, and culture..."
                          rows={5}
                          style={{ resize: 'vertical' }}
                        />
                      </div>

                      {/* Action Buttons */}
                      <div className="col-12">
                        <div className="border-top pt-4">
                          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                            <button type="submit" className="btn btn-warning px-4 py-2 fw-bold shadow-sm">
                              <i className="bi bi-check-circle-fill me-2"></i>Update Profile
                            </button>
                            <button 
                              type="button" 
                              className="btn btn-outline-primary px-4 py-2 fw-bold shadow-sm"
                              onClick={() => {
                                setProfile({
                                  companyName: "",
                                  email: "",
                                  phone: "",
                                  address: "",
                                  website: "",
                                  description: "",
                                });
                              }}
                            >
                              <i className="bi bi-arrow-clockwise me-2"></i>Reset Form
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Profile Preview Card */}
              <div className="card shadow-lg border-0 bg-body rounded mt-4">
                <div className="card-header border-bottom">
                  <h5 className="fw-bold mb-0 text-primary">
                    <i className="bi bi-eye-fill me-2"></i>Profile Preview
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {Object.entries(profile).map(([key, value]) => (
                      <div key={key} className="col-12 col-md-6">
                        <div className="p-3 bg-light rounded">
                          <strong className="text-capitalize text-secondary">
                            {key.replace(/([A-Z])/g, ' $1').toLowerCase()}:
                          </strong>
                          <div className="mt-1">
                            {value || <span className="text-muted">Not provided</span>}
                          </div>
                        </div>
                      </div>
                    ))}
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

export default BusinessProfile;
