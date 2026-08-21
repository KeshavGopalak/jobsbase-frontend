import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navb from "./HomeNav";
import "../../styles/JobApply.css";

function JobApply() {
  const { id } = useParams(); // ✅ Get job ID from URL

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    degree: "",
    fieldOfStudy: "",
    school: "",
    fromYear: "",
    toYear: "",
    skills: "",
    description: "",
  });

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

  // ✅ Moved inside component so `useParams()` works
  const postApply = async (formData) => {
    try {
      const response = await fetch(`https://jobsbase-backend.onrender.com/apply/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, userId: JSON.parse(localStorage.getItem("id") || "null") }),
      });

      if (!response.ok) throw new Error("Failed to submit application");

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error submitting application:", error);
      throw error;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await postApply(formData);
      console.log("Application submitted successfully:", result);
      alert("Application submitted successfully!");
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("Error submitting application. Please try again.");
    }
  };

  return (
    <>
      <Navb />
      <main className={`job-apply-container ${isDarkMode ? "dark-mode" : ""}`}>
        <h1>Apply for this Job</h1>
        <form className="job-apply-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input type="text" name="name" placeholder="Your full name" value={formData.name} onChange={handleChange} required />
          </label>

          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
          </label>

          <label>
            Phone Number
            <input type="tel" name="phone" placeholder="(123) 456-7890" value={formData.phone} onChange={handleChange} required />
          </label>

          <label>
            Highest Degree
            <input type="text" name="degree" placeholder="e.g. Bachelor of Science" value={formData.degree} onChange={handleChange} required />
          </label>

          <label>
            Field of Study
            <input type="text" name="fieldOfStudy" placeholder="e.g. Computer Science" value={formData.fieldOfStudy} onChange={handleChange} required />
          </label>

          <label>
            School
            <input type="text" name="school" placeholder="Your school name" value={formData.school} onChange={handleChange} required />
          </label>

          <label>
            From (Year)
            <input type="number" name="fromYear" placeholder="Start year" min="1900" max="2100" value={formData.fromYear} onChange={handleChange} required />
          </label>

          <label>
            To (Year)
            <input type="number" name="toYear" placeholder="End year or 'Present'" min="1900" max="2100" value={formData.toYear} onChange={handleChange} required />
          </label>

          <label>
            Skills (comma separated)
            <input type="text" name="skills" placeholder="e.g. JavaScript, React, CSS" value={formData.skills} onChange={handleChange} required />
          </label>

          <label>
            Description / Cover Letter
            <textarea name="description" rows="5" placeholder="Tell us about yourself..." value={formData.description} onChange={handleChange} required></textarea>
          </label>

          <button type="submit" className="submit-btn">
            Submit Application
          </button>
        </form>
      </main>
    </>
  );
}

export default JobApply;
