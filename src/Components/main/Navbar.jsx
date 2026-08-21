import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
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

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const navbarStyle = {
        backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
        boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
        padding: '1rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        borderBottom: `2px solid ${isDarkMode ? '#333' : '#e9ecef'}`
    };

    const containerStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1200px',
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
        gap: '2rem',
        alignItems: 'center',
        margin: 0,
        padding: 0,
        listStyle: 'none',
        [`@media (max-width: 768px)`]: {
            display: isOpen ? 'flex' : 'none',
            flexDirection: 'column',
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
            padding: '1rem',
            boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
            gap: '1rem'
        }
    };

    const linkStyle = {
        color: isDarkMode ? '#ffffff' : '#333333',
        textDecoration: 'none',
        fontWeight: '500',
        padding: '0.5rem 1rem',
        borderRadius: '0.375rem',
        transition: 'all 0.3s ease',
        border: '2px solid transparent'
    };

    const linkHoverStyle = {
        backgroundColor: '#0d6efd',
        color: '#ffffff',
        boxShadow: '0 0.25rem 0.5rem rgba(13, 110, 253, 0.25)'
    };

    const menuIconStyle = {
        display: 'none',
        cursor: 'pointer',
        color: isDarkMode ? '#ffffff' : '#333333',
        [`@media (max-width: 768px)`]: {
            display: 'block'
        }
    };

    return (
        <nav className="app-navbar" style={navbarStyle}>
            <div style={containerStyle}>
                <NavLink 
                    to="/" 
                    style={logoStyle}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                    <i className="bi bi-briefcase-fill me-2"></i>
                    JobsBase
                </NavLink>

                <div className={`navbar-links ${isOpen ? 'open' : ''}`} style={navLinksStyle}>
                    <NavLink 
                        to="/login" 
                        style={linkStyle}
                        className="nav-link"
                        onMouseOver={(e) => {
                            Object.assign(e.target.style, linkHoverStyle);
                        }}
                        onMouseOut={(e) => {
                            e.target.style.backgroundColor = 'transparent';
                            e.target.style.color = isDarkMode ? '#ffffff' : '#333333';
                            e.target.style.boxShadow = 'none';
                        }}
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        Login
                    </NavLink>
                    <NavLink 
                        to="/about" 
                        style={linkStyle}
                        className="nav-link"
                        onMouseOver={(e) => {
                            Object.assign(e.target.style, linkHoverStyle);
                        }}
                        onMouseOut={(e) => {
                            e.target.style.backgroundColor = 'transparent';
                            e.target.style.color = isDarkMode ? '#ffffff' : '#333333';
                            e.target.style.boxShadow = 'none';
                        }}
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="bi bi-info-circle me-2"></i>
                        About Us
                    </NavLink>
                </div>

                <div 
                    className="menu-icon" 
                    onClick={toggleMenu}
                    style={{
                        ...menuIconStyle,
                        display: window.innerWidth <= 768 ? 'block' : 'none'
                    }}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div 
                    className="mobile-menu"
                    style={{
                        display: 'block',
                        backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
                        borderTop: `1px solid ${isDarkMode ? '#333' : '#e9ecef'}`,
                        padding: '1rem',
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
                        '@media (min-width: 769px)': {
                            display: 'none'
                        }
                    }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <NavLink 
                            to="/login" 
                            style={{
                                ...linkStyle,
                                display: 'block',
                                textAlign: 'center',
                                padding: '0.75rem'
                            }}
                            onClick={() => setIsOpen(false)}
                        >
                            <i className="bi bi-box-arrow-in-right me-2"></i>
                            Login
                        </NavLink>
                        <NavLink 
                            to="/about" 
                            style={{
                                ...linkStyle,
                                display: 'block',
                                textAlign: 'center',
                                padding: '0.75rem'
                            }}
                            onClick={() => setIsOpen(false)}
                        >
                            <i className="bi bi-info-circle me-2"></i>
                            About
                        </NavLink>
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
