import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Navbar from "./Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";

function HomePage() {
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

  return (
    <>
      <Navbar />
      <main className={`${isDarkMode ? "dark-mode" : ""}`}>
        {/* HERO SECTION */}
        <section className="py-5" style={{ backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa' }}>
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="card shadow-lg mx-auto p-5 mb-5 bg-body rounded text-center"
              style={{ maxWidth: 800 }}
            >
              <h1 className="display-4 fw-bold mb-3 text-primary">JOBSBASE</h1>
              <p className="lead mb-4 text-secondary">
                Your Ultimate Destination for Career Heroes! Unlock Opportunities, Build Your Legacy, and Join the Workforce Revolution.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <NavLink to="/about" className="btn btn-warning px-4 py-2 fw-bold shadow-sm">
                    <i className="bi bi-info-circle-fill me-2"></i>Learn More
                  </NavLink>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <NavLink to="/login" className="btn btn-outline-primary px-4 py-2 fw-bold shadow-sm">
                    <i className="bi bi-rocket-takeoff-fill me-2"></i>Get Started
                  </NavLink>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* INFO CARDS */}
        <section className="py-5">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-5">
                <h2 className="h3 fw-bold text-primary mb-3">What Makes JobsBase Different?</h2>
                <div className="mx-auto" style={{ width: '60px', height: '3px', backgroundColor: '#0d6efd' }}></div>
              </div>
              
              <div className="row g-4">
                {[
                  { 
                    title: "Career-Focused", 
                    desc: "Connect with top companies, industry experts, and mentors to guide your career journey.",
                    icon: "bi bi-briefcase-fill"
                  },
                  { 
                    title: "AI-Driven Matches", 
                    desc: "Our AI system finds the perfect job for you based on your skills, interests, and goals.",
                    icon: "bi bi-robot"
                  },
                  { 
                    title: "Skill-Building Resources", 
                    desc: "Access exclusive tutorials, webinars, and industry insights to level up your professional game.",
                    icon: "bi bi-book-fill"
                  },
                  { 
                    title: "Global Reach", 
                    desc: "Find opportunities not just locally, but worldwide – your future knows no borders!",
                    icon: "bi bi-globe"
                  },
                  { 
                    title: "Real-Time Updates", 
                    desc: "Stay ahead of the curve with real-time job market trends, salary insights, and company news.",
                    icon: "bi bi-clock-fill"
                  },
                  { 
                    title: "Community Vibes", 
                    desc: "Join a network of passionate professionals, attend events, and grow together.",
                    icon: "bi bi-people-fill"
                  }
                ].map((card, index) => (
                  <motion.div
                    className="col-12 col-md-6 col-lg-4"
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="card shadow-lg h-100 border-0 bg-body rounded">
                      <div className="card-body p-4">
                        <div className="mb-3">
                          <i className={`${card.icon} text-primary fs-3`}></i>
                        </div>
                        <h5 className="card-title fw-bold mb-3">{card.title}</h5>
                        <p className="card-text text-secondary mb-0">{card.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-5" style={{ backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa' }}>
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="card shadow-lg mx-auto p-5 bg-body rounded text-center"
              style={{ maxWidth: 800 }}
            >
              <h2 className="h3 fw-bold mb-3 text-primary">
                Ready to Join the Workforce Revolution?
              </h2>
              <p className="lead mb-4 text-secondary">
                Whether you're a job seeker or an employer, JobsBase is your launchpad to the future. Find your dream job, discover talent, and make your mark on the world.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <NavLink to="/login" className="btn btn-warning px-4 py-2 fw-bold shadow-sm">
                    <i className="bi bi-person-fill-check me-2"></i>Sign In
                  </NavLink>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <NavLink to="/about" className="btn btn-outline-primary px-4 py-2 fw-bold shadow-sm">
                    <i className="bi bi-info-circle-fill me-2"></i>Learn More
                  </NavLink>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

export default HomePage;
