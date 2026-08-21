import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Menu, X, ChevronDown, Briefcase, Bell, Upload,
  MessageCircle, Users, AlertTriangle, User, Moon, Sun
} from "lucide-react";
import Logout from "../Logout";
import "../../styles/HomeNav.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function Navb({ userName = "User" }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedMode);
    document.body.classList.toggle("dark-mode", savedMode);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveDropdown(null);
  };

  const toggleDropdown = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.body.classList.toggle("dark-mode", newMode);
    localStorage.setItem("darkMode", newMode.toString());
  };

  const userData = JSON.parse(localStorage.getItem("user"));
  const hey = userData?.firstname || "User";

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="app-navbar navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom sticky-top"
    >
      <div className="container-fluid">
        <NavLink 
          to="/home" 
          className="navbar-brand fw-bold text-primary fs-3"
          onClick={closeMenu}
        >
          <motion.span
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            JobsBase
          </motion.span>
        </NavLink>

        <button className="navbar-toggler border-0" type="button" onClick={toggleMenu}>
          <motion.div
            animate={{ rotate: isMenuOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.div>
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item dropdown">
              <div
                className="nav-link dropdown-toggle d-flex align-items-center"
                role="button"
                onClick={() => toggleDropdown("jobs")}
              >
                <Briefcase size={16} className="me-2" /> 
                Jobs & Career 
                <motion.div
                  animate={{ rotate: activeDropdown === "jobs" ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={16} className="ms-1" />
                </motion.div>
              </div>
              <motion.ul 
                initial={{ opacity: 0, y: -10 }}
                animate={{ 
                  opacity: activeDropdown === "jobs" ? 1 : 0,
                  y: activeDropdown === "jobs" ? 0 : -10,
                  display: activeDropdown === "jobs" ? "block" : "none"
                }}
                transition={{ duration: 0.3 }}
                className="dropdown-menu shadow-lg border-0"
              >
                <li>
                  <NavLink to="/jobs" className="dropdown-item d-flex align-items-center py-2" onClick={closeMenu}>
                    <Briefcase size={16} className="me-2" /> Browse Jobs
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/notifications" className="dropdown-item d-flex align-items-center py-2" onClick={closeMenu}>
                    <Bell size={16} className="me-2" /> Job Notifications
                  </NavLink>
                </li>
              </motion.ul>
            </li>

            <li className="nav-item">
              <NavLink to="/upload" className="nav-link d-flex align-items-center" onClick={closeMenu}>
                <Upload size={16} className="me-2" /> Upload Content
              </NavLink>
            </li>

            <li className="nav-item dropdown">
              <div
                className="nav-link dropdown-toggle d-flex align-items-center"
                role="button"
                onClick={() => toggleDropdown("community")}
              >
                <Users size={16} className="me-2" /> 
                Community 
                <motion.div
                  animate={{ rotate: activeDropdown === "community" ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={16} className="ms-1" />
                </motion.div>
              </div>
              <motion.ul 
                initial={{ opacity: 0, y: -10 }}
                animate={{ 
                  opacity: activeDropdown === "community" ? 1 : 0,
                  y: activeDropdown === "community" ? 0 : -10,
                  display: activeDropdown === "community" ? "block" : "none"
                }}
                transition={{ duration: 0.3 }}
                className="dropdown-menu shadow-lg border-0"
              >
                <li>
                  <NavLink to="/chat" className="dropdown-item d-flex align-items-center py-2" onClick={closeMenu}>
                    <MessageCircle size={16} className="me-2" /> Chat with Businesses
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/follow" className="dropdown-item d-flex align-items-center py-2" onClick={closeMenu}>
                    <Users size={16} className="me-2" /> Follow & Connect
                  </NavLink>
                </li>
              </motion.ul>
            </li>

            <li className="nav-item">
              <NavLink to="/report" className="nav-link d-flex align-items-center" onClick={closeMenu}>
                <AlertTriangle size={16} className="me-2" /> Report
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/profile" className="nav-link d-flex align-items-center fw-semibold" onClick={closeMenu}>
                <User size={16} className="me-2" /> Hello, {hey}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/logout" className="nav-link text-danger fw-semibold" onClick={closeMenu}>
                Logout
              </NavLink>
            </li>

            <li className="nav-item">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-outline-secondary ms-3 d-flex align-items-center" 
                onClick={toggleDarkMode}
              >
                {darkMode ? <Sun size={16} className="me-2" /> : <Moon size={16} className="me-2" />}
                {darkMode ? "Light" : "Dark"}
              </motion.button>
            </li>
          </ul>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navb;
