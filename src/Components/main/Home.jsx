import React from "react";
import { NavLink } from "react-router-dom";
import Navbar from "./Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";

function HomePage() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="bg-light text-center py-5">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="display-4 fw-bold mb-3">JOBSBASE</h1>
            <p className="lead mb-4">
              Your Ultimate Destination for Career Heroes! Unlock Opportunities, Build Your Legacy, and Join the Workforce Revolution.
            </p>
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                <NavLink to="/about" className="btn btn-primary btn-lg">
                  Learn More
                </NavLink>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                <NavLink to="/login" className="btn btn-outline-primary btn-lg">
                  Get Started
                </NavLink>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INFO CARDS */}
      <section className="py-5 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-center fw-bold mb-5">
              What Makes JobsBase Different?
            </h2>
            <div className="row g-4">
              {[
                { title: "Career-Focused", desc: "Connect with top companies, industry experts, and mentors to guide your career journey." },
                { title: "AI-Driven Matches", desc: "Our AI system finds the perfect job for you based on your skills, interests, and goals." },
                { title: "Skill-Building Resources", desc: "Access exclusive tutorials, webinars, and industry insights to level up your professional game." },
                { title: "Global Reach", desc: "Find opportunities not just locally, but worldwide – your future knows no borders!" },
                { title: "Real-Time Updates", desc: "Stay ahead of the curve with real-time job market trends, salary insights, and company news." },
                { title: "Community Vibes", desc: "Join a network of passionate professionals, attend events, and grow together." }
              ].map((card, index) => (
                <motion.div
                  className="col-12 col-md-6 col-lg-4"
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="card h-100 shadow-sm border-0">
                    <div className="card-body">
                      <h5 className="card-title fw-bold">{card.title}</h5>
                      <p className="card-text text-muted">{card.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="fw-bold mb-3">
              Ready to Join the Workforce Revolution?
            </h2>
            <p className="lead mb-4 mx-auto" style={{ maxWidth: "700px" }}>
              Whether you're a job seeker or an employer, JobsBase is your launchpad to the future. Find your dream job, discover talent, and make your mark on the world.
            </p>
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                <NavLink to="/login" className="btn btn-primary btn-lg">
                  Sign In
                </NavLink>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                <NavLink to="/about" className="btn btn-outline-primary btn-lg">
                  Learn More
                </NavLink>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
