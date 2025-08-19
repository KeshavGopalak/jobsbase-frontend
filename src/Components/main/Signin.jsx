import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "../../styles/SignIn.css";  // keep your styling
import CryptoJS from "crypto-js";

async function invlogin(event) {
  event.preventDefault();

  const email = event.target[0].value;
  const password = event.target[1].value;

  try {
    const response = await fetch("https://7z5574jm-9000.use.devtunnels.ms/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    console.log(data);
    if (response.ok) {
      alert("Login successful!");
      localStorage.setItem("user", JSON.stringify(data.userName));
      sessionStorage.setItem("ut", JSON.stringify(data.ut));
      sessionStorage.setItem("email", JSON.stringify(data.email));
      localStorage.setItem("id", JSON.stringify(data.id));
      window.location.href = "/home";
    } else {
      alert("Login failed: " + data.message);
    }
  } catch (error) {
    console.error("Login error:", error);
  }
}

async function busilogin(event) {
  event.preventDefault();

  const email = event.target[0].value;
  const password = event.target[1].value;

  try {
    const response = await fetch("https://7z5574jm-9000.use.devtunnels.ms/busilogin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    console.log(data);
    if (response.ok) {
      alert("Login successful!");
      sessionStorage.setItem("ut", JSON.stringify(data.ut));
      sessionStorage.setItem("email", JSON.stringify(data.email));
      localStorage.setItem("user", JSON.stringify(data.userName));
      localStorage.setItem("id", JSON.stringify(data.id));
      window.location.href = "/business";
    } else {
      alert("Login failed: " + data.message);
    }
  } catch (error) {
    console.error("Login error:", error);
  }
}

function SignIn() {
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
        minHeight: "100vh",
        backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        paddingTop: '2rem',
        paddingBottom: '2rem'
      }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="text-center mb-4"
          >
            <div className="card shadow-lg mx-auto p-4 bg-body rounded" style={{ maxWidth: 600 }}>
              <h1 className="h3 fw-bold mb-3 text-primary">Sign In to JobsBase</h1>
              <p className="text-secondary mb-0">
                Choose your path and unlock your future.
              </p>
            </div>
          </motion.div>

          {/* Login Forms */}
          <div className="row g-3 justify-content-center" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            {/* Individual Login */}
            <motion.div
              className="col-12 col-lg-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <div className="card shadow-lg border-0 bg-body rounded h-100">
                <div className="card-body p-4">
                  <header className="text-center mb-3 border-bottom pb-3">
                    <div className="mb-2">
                      <i className="bi bi-person-fill text-primary" style={{ fontSize: '2rem' }}></i>
                    </div>
                    <h2 className="h5 fw-bold text-primary mb-0">Individual Login</h2>
                  </header>
                  
                  <form onSubmit={invlogin}>
                    <div className="mb-3">
                      <label className="form-label fw-semibold text-secondary small">
                        <i className="bi bi-envelope-fill me-1"></i>Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="Enter Your Email"
                        className="form-control"
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-semibold text-secondary small">
                        <i className="bi bi-lock-fill me-1"></i>Password
                      </label>
                      <input
                        type="password"
                        placeholder="Enter Your Password"
                        className="form-control"
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-warning w-100 fw-bold shadow-sm">
                      <i className="bi bi-box-arrow-in-right me-2"></i>Login
                    </button>
                  </form>
                  
                  <div className="mt-3 text-center">
                    <a href="#" className="text-decoration-none text-primary small">
                      <i className="bi bi-question-circle me-1"></i>Forgot password?
                    </a>
                  </div>
                  <div className="mt-2 text-center">
                    <small className="text-muted">
                      New To JobsBase?{" "}
                      <NavLink to="/individual-signup" className="text-decoration-none text-primary fw-semibold">
                        Sign up
                      </NavLink>
                    </small>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Business Login */}
            <motion.div
              className="col-12 col-lg-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <div className="card shadow-lg border-0 bg-body rounded h-100">
                <div className="card-body p-4">
                  <header className="text-center mb-3 border-bottom pb-3">
                    <div className="mb-2">
                      <i className="bi bi-building-fill text-primary" style={{ fontSize: '2rem' }}></i>
                    </div>
                    <h2 className="h5 fw-bold text-primary mb-0">Business Login</h2>
                  </header>
                  
                  <form onSubmit={busilogin}>
                    <div className="mb-3">
                      <label className="form-label fw-semibold text-secondary small">
                        <i className="bi bi-envelope-fill me-1"></i>Business Email
                      </label>
                      <input
                        type="email"
                        placeholder="Enter Your Email"
                        className="form-control"
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-semibold text-secondary small">
                        <i className="bi bi-lock-fill me-1"></i>Password
                      </label>
                      <input
                        type="password"
                        placeholder="Enter Your Password"
                        className="form-control"
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-outline-primary w-100 fw-bold shadow-sm">
                      <i className="bi bi-briefcase-fill me-2"></i>Business Login
                    </button>
                  </form>
                  
                  <div className="mt-3 text-center">
                    <a href="#" className="text-decoration-none text-primary small">
                      <i className="bi bi-question-circle me-1"></i>Forgot password?
                    </a>
                  </div>
                  <div className="mt-2 text-center">
                    <small className="text-muted">
                      New To JobsBase?{" "}
                      <NavLink to="/business-signup" className="text-decoration-none text-primary fw-semibold">
                        Sign up
                      </NavLink>
                    </small>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}

export default SignIn;