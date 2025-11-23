import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "../../styles/AboutUs.css"; // Keep or adjust styling

function AboutUs() {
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
      <main className={`${isDarkMode ? "dark-mode" : ""}`} style={{ 
        backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        minHeight: "100vh"
      }}>
        {/* HERO Section */}
        <section className="py-5">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: -60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="card shadow-lg mx-auto p-5 mb-5 bg-body rounded text-center"
              style={{ maxWidth: 900 }}
            >
              <header className="mb-4 border-bottom pb-4">
                <h1 className="display-4 fw-bold mb-3 text-primary">ABOUT JOBSBASE</h1>
                <div className="mx-auto" style={{ width: '80px', height: '4px', backgroundColor: '#0d6efd' }}></div>
              </header>
              
              <section className="mb-4">
                <p className="lead mb-4 text-secondary">
                  JobsBase is a dynamic platform connecting job seekers with businesses.
                  Our mission is to streamline the job search process and empower individuals
                  to find the right opportunities. We believe in creating meaningful
                  connections that drive growth, success, and innovation.
                </p>
                <p className="lead text-secondary">
                  Whether you're an individual looking for your dream job or a business
                  seeking top talent, JobsBase provides the tools you need to succeed.
                </p>
              </section>

              <div className="row g-4 mt-4">
                <div className="col-md-4">
                  <div className="p-3">
                    <i className="bi bi-target text-primary fs-1 mb-3 d-block"></i>
                    <h5 className="fw-bold mb-2">Our Mission</h5>
                    <p className="text-secondary small mb-0">Connecting talent with opportunity through innovative technology</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3">
                    <i className="bi bi-eye text-primary fs-1 mb-3 d-block"></i>
                    <h5 className="fw-bold mb-2">Our Vision</h5>
                    <p className="text-secondary small mb-0">To be the leading platform for career advancement worldwide</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3">
                    <i className="bi bi-heart text-primary fs-1 mb-3 d-block"></i>
                    <h5 className="fw-bold mb-2">Our Values</h5>
                    <p className="text-secondary small mb-0">Innovation, integrity, and empowerment for all users</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-5">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-5">
                <h2 className="h3 fw-bold text-primary mb-3">Why Choose JobsBase?</h2>
                <div className="mx-auto" style={{ width: '60px', height: '3px', backgroundColor: '#0d6efd' }}></div>
              </div>

              <div className="row g-4">
                {[
                  {
                    icon: "bi bi-lightning-charge-fill",
                    title: "Fast & Efficient",
                    description: "Quick job matching with our advanced algorithms"
                  },
                  {
                    icon: "bi bi-shield-check-fill",
                    title: "Secure Platform",
                    description: "Your data is protected with enterprise-level security"
                  },
                  {
                    icon: "bi bi-people-fill",
                    title: "Community Driven",
                    description: "Connect with professionals and grow your network"
                  },
                  {
                    icon: "bi bi-graph-up-arrow",
                    title: "Career Growth",
                    description: "Tools and resources to advance your professional journey"
                  },
                  {
                    icon: "bi bi-award-fill",
                    title: "Quality Matches",
                    description: "Carefully vetted opportunities and candidates"
                  },
                  {
                    icon: "bi bi-headset",
                    title: "24/7 Support",
                    description: "Our team is here to help you succeed"
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="col-12 col-md-6 col-lg-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="card shadow-lg h-100 border-0 bg-body rounded">
                      <div className="card-body p-4 text-center">
                        <i className={`${feature.icon} text-primary fs-2 mb-3 d-block`}></i>
                        <h5 className="fw-bold mb-3">{feature.title}</h5>
                        <p className="text-secondary mb-0">{feature.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-5">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="card shadow-lg mx-auto p-5 bg-body rounded text-center"
              style={{ maxWidth: 800 }}
            >
              <h2 className="h3 fw-bold mb-3 text-primary">Join the Workforce Revolution</h2>
              <p className="lead mb-4 text-secondary">
                Ready to discover new opportunities or find top talent?
                JobsBase is your ultimate launchpad to success.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                <motion.a
                  href="/login"
                  className="btn btn-warning px-4 py-2 fw-bold shadow-sm text-decoration-none"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <i className="bi bi-person-fill-check me-2"></i>Sign In
                </motion.a>
                <motion.a
                  href="/"
                  className="btn btn-outline-primary px-4 py-2 fw-bold shadow-sm text-decoration-none"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <i className="bi bi-house-fill me-2"></i>Home
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

export default AboutUs;
