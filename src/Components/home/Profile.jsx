import React, { useState, useEffect } from "react";
import { Camera, Check, Mail, Save, UserRound } from "lucide-react";
import Navb from "./HomeNav";
import "../../styles/ProfileWorkspace.css";
import { API_URL } from "../../api.js";

function Profile() {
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
        setfirstname(userData.firstname || "");
        setlastname(userData.lastname || "");
        const storedEmail = sessionStorage.getItem("email");
        let sessionEmail = storedEmail || "";
        try { sessionEmail = JSON.parse(storedEmail) || sessionEmail; } catch { sessionEmail = storedEmail || ""; }
        setemail(userData.email || sessionEmail);
        if (userData.image) setImage(userData.image);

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
      } catch {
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
      <main className={`profile-workspace ${isDarkMode ? "dark-mode" : ""}`}>
        <header className="profile-heading">
          <span className="profile-kicker"><UserRound size={15} /> Your account</span>
          <h1>Profile settings</h1>
          <p>Keep your professional details current and easy to recognize.</p>
        </header>

        {loading && (
          <div className="profile-state" role="status">
            <span className="profile-spinner" />Loading profile...
          </div>
        )}

        {!loading && (
          <section className="profile-editor">
            <aside className="profile-identity">
              <div className="profile-avatar-wrap">
                <div className="profile-avatar-frame">
                      {image ? <img src={image} alt="Profile" className="profile-avatar" onError={() => setImage(null)} /> : <span className="profile-avatar-fallback" aria-label="Profile initials">{`${firstname[0] || ""}${lastname[0] || ""}`.toUpperCase() || "U"}</span>}
                      <label htmlFor="imageUpload" className="profile-avatar-edit" aria-label="Change profile photo" title="Change profile photo">
                        <Camera size={17} />
                      </label>
                </div>
                <input id="imageUpload" type="file" accept="image/*" onChange={handleImageChange} className="profile-file-input" />
              </div>
              <h2>{[firstname, lastname].filter(Boolean).join(" ") || "Your name"}</h2>
              <p>{email || "Add an email address"}</p>
              <span className="profile-status"><Check size={14} /> Profile details</span>
            </aside>

            <div className="profile-form-panel">
              <header className="profile-form-heading"><div><span>Personal information</span><h2>Update your details</h2></div><p>Fields marked with * are required.</p></header>
              <form onSubmit={userProfile}>
                <div className="profile-fields">
                  <div className="profile-field">
                    <label htmlFor="firstname">First name <span>*</span></label>
                        <input
                          id="firstname"
                          type="text"
                          className="form-control"
                          value={firstname}
                          onChange={(e) => setfirstname(e.target.value)}
                          placeholder="First name"
                          autoComplete="given-name"
                        />
                  </div>
                  <div className="profile-field">
                    <label htmlFor="lastname">Last name <span>*</span></label>
                        <input
                          id="lastname"
                          type="text"
                          className="form-control"
                          value={lastname}
                          onChange={(e) => setlastname(e.target.value)}
                          placeholder="Last name"
                          autoComplete="family-name"
                        />
                  </div>
                  <div className="profile-field profile-field-wide">
                    <label htmlFor="email">Email address <span>*</span></label>
                        <input
                          id="email"
                          type="email"
                          className="form-control"
                          value={email}
                          onChange={(e) => setemail(e.target.value)}
                          placeholder="name@example.com"
                          autoComplete="email"
                        />
                  </div>
                </div>

                {error && <div className="profile-error" role="alert">{error}</div>}

                <footer className="profile-form-footer">
                  <span><Mail size={15} /> Your email is used for account communication.</span>
                  <button type="submit" className="profile-save-button" disabled={saving}>
                    <Save size={16} />{saving ? "Saving..." : "Save changes"}
                  </button>
                </footer>
              </form>
            </div>
          </section>
        )}
      </main>
    </>
  );
}

export default Profile;
