import { motion } from "framer-motion";
import Navb from "./HomeNav";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import "../../styles/SignedInHomePage.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function SignedInHomePage() {
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const userData = JSON.parse(localStorage.getItem("user"));
  const hey = userData?.firstname || "User";

  const quickLinks = [
    { 
      path: "/jobs", 
      label: "Browse Jobs", 
      icon: "bi-briefcase-fill",
      description: "Find your next opportunity"
    },
    { 
      path: "/upload", 
      label: "Upload Content", 
      icon: "bi-cloud-upload-fill",
      description: "Share courses & videos"
    },
    { 
      path: "/chat", 
      label: "Business Chat", 
      icon: "bi-chat-dots-fill",
      description: "Connect with employers"
    },
    { 
      path: "/follow", 
      label: "Network", 
      icon: "bi-people-fill",
      description: "Follow businesses & people"
    },
    {
      path: "/content",
      label: "Courses & Videos",
      icon: "bi-play-btn-fill",
      description: "Learn from the community"
    },
  ];

  const feedItems = [
    {
      title: "New AI Course Launched!",
      description: "Learn the latest in artificial intelligence",
      time: "2 hours ago",
      type: "course"
    },
    {
      title: "Networking Event This Friday",
      description: "Join us for professional networking",
      time: "1 day ago",
      type: "event"
    },
    {
      title: "12 New Jobs Posted Today!",
      description: "Fresh opportunities in tech and design",
      time: "3 hours ago",
      type: "jobs"
    }
  ];

  return (
    <>
      <Navb />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="card shadow-lg text-center mb-5 p-5 bg-body rounded"
        >
          <h1 className="display-4 fw-bold text-primary mb-3">
            Hey, {hey}! 👋
          </h1>
          <p className="lead text-secondary mb-0">
            Your career journey starts here. Explore and apply with ease!
          </p>
        </motion.section>

        {/* Quick Links */}
        <section className="mb-5">
          <h2 className="h4 fw-bold mb-4 text-center">Quick Actions</h2>
          <div className="row g-4">
            {quickLinks.map((link, index) => (
              <motion.div
                key={index}
                className="col-sm-6 col-lg-3"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <NavLink
                  to={link.path}
                  className="card shadow-lg h-100 text-decoration-none bg-body rounded"
                >
                  <div className="card-body text-center p-4">
                    <i className={`bi ${link.icon} text-primary fs-1 mb-3`}></i>
                    <h3 className="h6 fw-bold mb-2">{link.label}</h3>
                    <p className="text-muted small mb-0">{link.description}</p>
                  </div>
                </NavLink>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Feed Section */}
        <section>
          <h2 className="h4 fw-bold mb-4">Latest Updates</h2>
          <div className="row g-3">
            {feedItems.map((item, index) => (
              <motion.div
                key={index}
                className="col-12"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ x: 5 }}
              >
                <div className="card shadow-lg bg-body rounded">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-start">
                      <div className="flex-shrink-0 me-3">
                        <span className={`badge ${
                          item.type === 'course' ? 'bg-info' :
                          item.type === 'event' ? 'bg-warning' : 'bg-success'
                        } px-3 py-2`}>
                          {item.type === 'course' && <i className="bi bi-book-fill me-1"></i>}
                          {item.type === 'event' && <i className="bi bi-calendar-event-fill me-1"></i>}
                          {item.type === 'jobs' && <i className="bi bi-briefcase-fill me-1"></i>}
                          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                        </span>
                      </div>
                      <div className="flex-grow-1">
                        <h3 className="h6 fw-bold text-primary mb-1">{item.title}</h3>
                        <p className="text-muted mb-1">{item.description}</p>
                        <small className="text-secondary">
                          <i className="bi bi-clock-fill me-1"></i>{item.time}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default SignedInHomePage;
