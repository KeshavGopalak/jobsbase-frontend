import { motion } from "framer-motion";
import Navbar from "./Navbar";
import "../../styles/AboutUs.css"; // Keep or adjust styling

function AboutUs() {
  return (
    <>
      <Navbar />
      <div className="container-fluid bg-light text-dark min-vh-100 py-5">
        {/* HERO Section */}
        <div className="row align-items-center justify-content-center text-center py-5">
          <motion.div
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="col-12 col-md-10 col-lg-8"
          >
            <h1 className="display-4 fw-bold mb-4">ABOUT JOBSBASE</h1>
            <p className="lead mb-3">
              JobsBase is a dynamic platform connecting job seekers with businesses.
              Our mission is to streamline the job search process and empower individuals
              to find the right opportunities. We believe in creating meaningful
              connections that drive growth, success, and innovation.
            </p>
            <p className="lead">
              Whether you're an individual looking for your dream job or a business
              seeking top talent, JobsBase provides the tools you need to succeed.
            </p>
          </motion.div>
        </div>

        {/* CTA Section */}
        <div className="row align-items-center justify-content-center text-center py-5 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="col-12 col-md-8"
          >
            <h2 className="fw-bold mb-3">Join the Workforce Revolution</h2>
            <p className="mb-4">
              Ready to discover new opportunities or find top talent?
              JobsBase is your ultimate launchpad to success.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <motion.a
                href="/login"
                className="btn btn-primary px-4 py-2"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Sign In
              </motion.a>
              <motion.a
                href="/"
                className="btn btn-outline-primary px-4 py-2"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Home
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default AboutUs;
