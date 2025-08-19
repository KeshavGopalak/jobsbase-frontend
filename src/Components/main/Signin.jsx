import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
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
  return (
    <>
      <Navbar />
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f5f7fa",
          color: "#333",
          paddingTop: "3rem",
          paddingBottom: "3rem",
        }}
        className="container"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center mb-5"
        >
          <h1 className="signin-header-aesthetic">Sign In to JobsBase</h1>
          <p className="header-subtext-aesthetic">
            Choose your path and unlock your future.
          </p>
        </motion.div>

        {/* Login Forms */}
        <div className="row g-4 justify-content-center">
          {/* Individual Login */}
          <motion.div
            className="col-md-5"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="card signin-card-aesthetic p-4 shadow-soft">
              <h2 className="text-center mb-4 accent-color">Individual Login</h2>
              <form onSubmit={invlogin}>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="form-control input-aesthetic mb-3"
                  required
                />
                <input
                  type="password"
                  placeholder="Enter Your Password"
                  className="form-control input-aesthetic mb-3"
                  required
                />
                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>
              </form>
              <div className="mt-3 text-center">
                <a href="#" className="link-aesthetic">
                  Forgot password?
                </a>
              </div>
              <div className="mt-3 text-center text-muted">
                New To JobsBase?{" "}
                <NavLink to="/individual-signup" className="link-aesthetic">
                  Sign up
                </NavLink>
              </div>
            </div>
          </motion.div>

          {/* Business Login */}
          <motion.div
            className="col-md-5"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="card signin-card-aesthetic p-4 shadow-soft">
              <h2 className="text-center mb-4 accent-color">Business Login</h2>
              <form onSubmit={busilogin}>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="form-control input-aesthetic mb-3"
                  required
                />
                <input
                  type="password"
                  placeholder="Enter Your Password"
                  className="form-control input-aesthetic mb-3"
                  required
                />
                <button type="submit" className="btn btn-secondary w-100">
                  Business Login
                </button>
              </form>
              <div className="mt-3 text-center">
                <a href="#" className="link-aesthetic">
                  Forgot password?
                </a>
              </div>
              <div className="mt-3 text-center text-muted">
                New To JobsBase?{" "}
                <NavLink to="/business-signup" className="link-aesthetic">
                  Sign up
                </NavLink>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default SignIn;
