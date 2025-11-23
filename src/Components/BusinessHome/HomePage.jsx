// BusinessHome.jsx
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import BusinessNavbar from "./BusinessNavbar.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';

function BusinessHome() {
  const businessName = "NovaTech Solutions";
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

  const dashboardItems = [
    {
      title: "Post a New Job",
      description: "Quickly share new opportunities with job seekers.",
      link: "/business/post-job",
      buttonText: "Post Job",
      icon: "bi-plus-circle-fill",
      color: "warning"
    },
    {
      title: "Upload Course/Video",
      description: "Share educational resources and boost your employer brand.",
      link: "/business/upload",
      buttonText: "Upload Content",
      icon: "bi-cloud-upload-fill",
      color: "info"
    },
    {
      title: "Report Wrongful Activities",
      description: "Help maintain a safe and trustworthy platform.",
      link: "/business/report",
      buttonText: "Report Now",
      icon: "bi-shield-exclamation",
      color: "danger"
    },
    {
      title: "Track Performance",
      description: "Monitor views, interactions, and applicant stats.",
      link: "/business/analytics",
      buttonText: "View Analytics",
      icon: "bi-graph-up",
      color: "success"
    }
  ];

  const recentActivities = [
    { text: "You received 4 new job applications.", icon: "bi-person-plus-fill" },
    { text: "Your post \"Frontend Intern\" reached 1,200 views.", icon: "bi-eye-fill" },
    { text: "Your new video \"Career Tips 2025\" got 48 likes.", icon: "bi-heart-fill" },
    { text: "2 new businesses followed you.", icon: "bi-people-fill" }
  ];

  return (
    <>
      <BusinessNavbar />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <h1 className="display-4 fw-bold text-primary mb-3">Welcome back, {businessName}</h1>
          <p className="lead text-secondary">Manage your postings, connect with talents, and track your success.</p>
        </motion.div>

        {/* Dashboard Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-5"
        >
          <div className="row g-4">
            {dashboardItems.map((item, index) => (
              <div key={index} className="col-lg-6">
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body d-flex flex-column p-4">
                    <div className="d-flex align-items-center mb-3">
                      <i className={`${item.icon} fs-2 text-${item.color} me-3`}></i>
                      <h3 className="card-title h5 mb-0">{item.title}</h3>
                    </div>
                    <p className="card-text text-secondary flex-grow-1">{item.description}</p>
                    <NavLink to={item.link} className="text-decoration-none">
                      <button className={`btn btn-${item.color} px-4 fw-bold shadow-sm w-100`}>
                        {item.buttonText}
                      </button>
                    </NavLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Recent Activity */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="card shadow-lg mx-auto"
          style={{ maxWidth: 800 }}
        >
          <div className="card-header bg-primary text-white">
            <h2 className="h4 mb-0">
              <i className="bi bi-clock-history me-2"></i>Recent Activity
            </h2>
          </div>
          <div className="card-body p-4">
            <div className="list-group list-group-flush">
              {recentActivities.map((activity, index) => (
                <div key={index} className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-center">
                    <i className={`${activity.icon} text-primary me-3 fs-5`}></i>
                    <span>{activity.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>
    </>
  );
}

export default BusinessHome;
