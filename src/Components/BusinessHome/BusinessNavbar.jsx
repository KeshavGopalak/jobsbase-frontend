import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

function BusinessNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    // Load saved dark mode preference from localStorage
    const saved = localStorage.getItem("business-dark-mode");
    return saved === "true";
  });

  useEffect(() => {
    // Apply or remove dark mode class on <body>
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

    // Save dark mode preference
    localStorage.setItem("business-dark-mode", darkMode);
  }, [darkMode]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navbarStyle = {
    backgroundColor: darkMode ? '#1a1a1a' : '#ffffff',
    boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    borderBottom: `2px solid ${darkMode ? '#333' : '#e9ecef'}`
  };

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 1rem'
  };

  const logoStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#0d6efd',
    textDecoration: 'none',
    transition: 'all 0.3s ease'
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
    margin: 0,
    padding: 0,
    listStyle: 'none',
    flexWrap: 'wrap'
  };

  const linkStyle = {
    color: darkMode ? '#ffffff' : '#333333',
    textDecoration: 'none',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    borderRadius: '0.375rem',
    transition: 'all 0.3s ease',
    border: '2px solid transparent',
    fontSize: '0.9rem'
  };

  const linkHoverStyle = {
    backgroundColor: '#0d6efd',
    color: '#ffffff',
    boxShadow: '0 0.25rem 0.5rem rgba(13, 110, 253, 0.25)'
  };

  const buttonStyle = {
    ...linkStyle,
    backgroundColor: darkMode ? '#ffc107' : '#ffc107',
    color: '#000',
    border: '2px solid #ffc107',
    fontWeight: 'bold'
  };

  return (
    <nav className="app-navbar" style={navbarStyle}>
      <div style={containerStyle}>
        {/* Logo */}
        <NavLink 
          to="/business" 
          style={logoStyle}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          <i className="bi bi-building-fill me-2"></i>
          JobsBase Business
        </NavLink>

        {/* Main Navigation Links */}
        <div className={`nav-center ${isOpen ? 'open' : ''}`} style={{
          ...navLinksStyle,
          display: window.innerWidth <= 992 ? (isOpen ? 'flex' : 'none') : 'flex',
          position: window.innerWidth <= 992 ? 'absolute' : 'static',
          top: window.innerWidth <= 992 ? '100%' : 'auto',
          left: window.innerWidth <= 992 ? 0 : 'auto',
          right: window.innerWidth <= 992 ? 0 : 'auto',
          backgroundColor: window.innerWidth <= 992 ? (darkMode ? '#1a1a1a' : '#ffffff') : 'transparent',
          padding: window.innerWidth <= 992 ? '1rem' : '0',
          boxShadow: window.innerWidth <= 992 ? '0 0.5rem 1rem rgba(0, 0, 0, 0.15)' : 'none',
          flexDirection: window.innerWidth <= 992 ? 'column' : 'row',
          gap: window.innerWidth <= 992 ? '0.5rem' : '1.5rem'
        }}>
          <NavLink 
            to="/business/post-job" 
            style={linkStyle}
            onMouseOver={(e) => Object.assign(e.target.style, linkHoverStyle)}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = darkMode ? '#ffffff' : '#333333';
              e.target.style.boxShadow = 'none';
            }}
            onClick={() => setIsOpen(false)}
          >
            <i className="bi bi-plus-circle me-1"></i>Post Job
          </NavLink>
          
          <NavLink 
            to="/business/chat" 
            style={linkStyle}
            onMouseOver={(e) => Object.assign(e.target.style, linkHoverStyle)}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = darkMode ? '#ffffff' : '#333333';
              e.target.style.boxShadow = 'none';
            }}
            onClick={() => setIsOpen(false)}
          >
            <i className="bi bi-chat-dots me-1"></i>Chat
          </NavLink>
          
          <NavLink 
            to="/business/upload" 
            style={linkStyle}
            onMouseOver={(e) => Object.assign(e.target.style, linkHoverStyle)}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = darkMode ? '#ffffff' : '#333333';
              e.target.style.boxShadow = 'none';
            }}
            onClick={() => setIsOpen(false)}
          >
            <i className="bi bi-upload me-1"></i>Upload
          </NavLink>
          
          <NavLink 
            to="/business/report" 
            style={linkStyle}
            onMouseOver={(e) => Object.assign(e.target.style, linkHoverStyle)}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = darkMode ? '#ffffff' : '#333333';
              e.target.style.boxShadow = 'none';
            }}
            onClick={() => setIsOpen(false)}
          >
            <i className="bi bi-flag me-1"></i>Report
          </NavLink>
          
          <NavLink 
            to="/business/manage-jobs" 
            style={linkStyle}
            onMouseOver={(e) => Object.assign(e.target.style, linkHoverStyle)}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = darkMode ? '#ffffff' : '#333333';
              e.target.style.boxShadow = 'none';
            }}
            onClick={() => setIsOpen(false)}
          >
            <i className="bi bi-gear me-1"></i>Manage Jobs
          </NavLink>
        </div>

        {/* Right Side Actions */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <NavLink 
            to="/business/profile" 
            style={linkStyle}
            onMouseOver={(e) => Object.assign(e.target.style, linkHoverStyle)}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = darkMode ? '#ffffff' : '#333333';
              e.target.style.boxShadow = 'none';
            }}
          >
            <i className="bi bi-person-circle me-1"></i>Profile
          </NavLink>

          <button 
            style={buttonStyle}
            onClick={() => setDarkMode(!darkMode)}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#ffcd39';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#ffc107';
              e.target.style.transform = 'scale(1)';
            }}
          >
            <i className={`bi ${darkMode ? 'bi-sun-fill' : 'bi-moon-fill'} me-1`}></i>
            {darkMode ? "Light" : "Dark"}
          </button>

          <NavLink 
            to="/logout" 
            style={{
              ...linkStyle,
              backgroundColor: '#dc3545',
              color: '#ffffff',
              border: '2px solid #dc3545'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#c82333';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#dc3545';
              e.target.style.transform = 'scale(1)';
            }}
          >
            <i className="bi bi-box-arrow-right me-1"></i>Logout
          </NavLink>

          {/* Mobile Menu Toggle */}
          <div 
            onClick={toggleMenu}
            style={{
              display: window.innerWidth <= 992 ? 'block' : 'none',
              cursor: 'pointer',
              color: darkMode ? '#ffffff' : '#333333',
              marginLeft: '0.5rem'
            }}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default BusinessNavbar;
