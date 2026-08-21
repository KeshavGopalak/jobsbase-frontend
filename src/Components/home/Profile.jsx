import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navb from "./HomeNav";
import "../../styles/profile.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function Profile() {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:9000";
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [email, setemail] = useState("");
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

  const userData = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;
  
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem("user"));
        
        const userId = JSON.parse(localStorage.getItem("id") || "null");
        if (!userData || !userId) {
          setError("User not found. Please login again.");
          setLoading(false);
          return;
        }

        const response = await fetch(`${API_URL}/getuserprofile?userId=${userId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          },
        });
        
        const data = await response.json();
        
        if (response.ok) {
          setfirstname(data.firstname || "");
          setlastname(data.lastname || "");
          setemail(data.email || "");
          if (data.image) {
            setImage(data.image);
          }
        } else {
          setError("Failed to fetch user data");
        }
      } catch (error) {
        setError("Error loading profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setFile(file);
    }
  };

  const userProfile = async (event) => {
    event.preventDefault();
    if (!firstname.trim() || !email.trim() || !lastname.trim()) {
      setError("First name, last name and email cannot be empty.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    
    setError("");
    setSaving(true);

    try {
      let imageBase64 = null;
      if (file) {
        imageBase64 = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      const userData = JSON.parse(localStorage.getItem("user"));
      const userId = JSON.parse(localStorage.getItem("id") || "null");
      if (!userData || !userId) {
        setError("User not found. Please login again.");
        setSaving(false);
        return;
      }

      const payload = {
        userId,
        firstname: firstname,
        lastname: lastname,
        email: email,
        image: imageBase64,
      };

      const response = await fetch(`${API_URL}/userprofile`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      
      if (response.ok) {
        const updatedUserData = { ...userData, firstname, lastname, email };
        localStorage.setItem("user", JSON.stringify(updatedUserData));
        alert("Profile updated successfully!");
        window.location.href = "/home";
      } else {
        setError("Profile update failed: " + data.message);
      }
    } catch (error) {
      setError("Profile update error: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navb />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <h1 className="display-5 fw-bold text-primary mb-3">Edit Your Profile</h1>
          <p className="lead text-secondary">Keep your information up to date</p>
        </motion.header>

        {loading && (
          <div className="d-flex justify-content-center align-items-center" style={{minHeight: '40vh'}}>
            <div className="spinner-border text-primary me-3" role="status"></div>
            <span className="fs-4">Loading profile...</span>
          </div>
        )}

        {!loading && (
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="card shadow-lg bg-body rounded"
              >
                <div className="card-body p-5">
                  {/* Profile Image Section */}
                  <div className="text-center mb-5">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="position-relative d-inline-block"
                    >
                      <img
                        src={image || "https://i.imgur.com/6VBx3io.png"}
                        alt="Profile"
                        className="rounded-circle border-4 border-primary shadow-lg"
                        style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                      />
                      <label 
                        htmlFor="imageUpload" 
                        className="position-absolute bottom-0 end-0 btn btn-primary rounded-circle p-2"
                        style={{ cursor: 'pointer' }}
                      >
                        <i className="bi bi-camera-fill"></i>
                      </label>
                    </motion.div>
                    <input
                      id="imageUpload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="d-none"
                    />
                    <p className="text-muted mt-2 small">Click the camera icon to change your photo</p>
                  </div>

                  {/* Form Section */}
                  <form onSubmit={userProfile}>
                    <div className="row g-4">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="bi bi-person-fill me-2 text-primary"></i>First Name
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          value={firstname}
                          onChange={(e) => setfirstname(e.target.value)}
                          placeholder="Enter your first name"
                        />
                      </div>
                      
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          <i className="bi bi-person-fill me-2 text-primary"></i>Last Name
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          value={lastname}
                          onChange={(e) => setlastname(e.target.value)}
                          placeholder="Enter your last name"
                        />
                      </div>
                      
                      <div className="col-12">
                        <label className="form-label fw-semibold">
                          <i className="bi bi-envelope-fill me-2 text-primary"></i>Email Address
                        </label>
                        <input
                          type="email"
                          className="form-control form-control-lg"
                          value={email}
                          onChange={(e) => setemail(e.target.value)}
                          placeholder="Enter your email address"
                        />
                      </div>
                    </div>

                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="alert alert-danger mt-4"
                      >
                        <i className="bi bi-exclamation-triangle-fill me-2"></i>
                        {error}
                      </motion.div>
                    )}

                    <div className="d-grid gap-2 mt-5">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="btn btn-warning btn-lg fw-bold shadow-sm"
                        disabled={saving}
                      >
                        {saving ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Saving Changes...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-check-circle-fill me-2"></i>
                            Save Changes
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

export default Profile;
