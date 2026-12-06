import { NavLink, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, BookmarkPlus, BriefcaseBusiness, Check, Clock3, MapPin, Share2, Wallet } from "lucide-react";
import Navb from "./HomeNav";
import { API_URL } from "../../api.js";
import "../../styles/JobRole.css";

function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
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

  // Fetch job details
  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await fetch(`${API_URL}/jobs/${id}`);
        if (!response.ok) throw new Error("Job not found");
        const data = await response.json();
        setJob(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchJobDetails();
  }, [id]);

  // Save job to localStorage
  const saveJobs = () => {
    const savedJobIds = JSON.parse(localStorage.getItem("savedJobIds")) || [];
    if (!savedJobIds.includes(id)) {
      savedJobIds.push(id);
      localStorage.setItem("savedJobIds", JSON.stringify(savedJobIds));
      alert("Job saved successfully!");
    } else {
      alert("This job is already saved!");
    }
  };

  return (
    <>
      <Navb />
      <main className={`job-role-workspace ${isDarkMode ? "dark-mode" : ""}`}>
        <div className="job-role-inner">
          <NavLink to="/jobs" className="job-role-back"><ArrowLeft size={16} /> Back to jobs</NavLink>
          {loading && <div className="job-role-state" role="status"><span className="job-role-spinner" />Loading role details...</div>}
          {error && <div className="job-role-state job-role-error"><h1>Role unavailable</h1><p>{error}</p><NavLink to="/jobs">Return to Find Jobs</NavLink></div>}
          {!loading && !error && job && (
            <article className="job-role-layout">
              <section className="job-role-main">
                <header className="job-role-header">
                  <span className="job-role-kicker"><BriefcaseBusiness size={15} /> Open position</span>
                  <h1>{job.title}</h1>
                  <p className="job-role-company">{job.name || job.companyName || "Hiring company"}</p>
                  <div className="job-role-meta">
                    {job.location && <span><MapPin size={16} />{job.location}</span>}
                    {job.salary && <span><Wallet size={16} />{job.salary}</span>}
                    {job.createdAt && <span><Clock3 size={16} />Posted {new Date(job.createdAt).toLocaleDateString()}</span>}
                  </div>
                </header>
                <section className="job-role-section"><h2>About the role</h2><p>{job.description || "No description has been provided for this role yet."}</p></section>
                <section className="job-role-section"><h2>Skills and experience</h2>{job.skills ? <div className="job-role-skills">{String(job.skills).split(",").map((skill) => skill.trim()).filter(Boolean).map((skill) => <span key={skill}><Check size={14} />{skill}</span>)}</div> : <p className="job-role-muted">No specific skills listed.</p>}</section>
              </section>
              <aside className="job-role-sidebar">
                <span className="job-role-sidebar-label">Interested?</span>
                <h2>Make your next move.</h2>
                <p>Apply for this role or save it to come back later.</p>
                <NavLink to={`/apply/${id}`} className="job-role-apply">Apply for this role</NavLink>
                <button className="job-role-secondary" onClick={saveJobs} type="button"><BookmarkPlus size={16} />Save role</button>
                <button className="job-role-secondary" onClick={() => navigator.clipboard.writeText(window.location.href)} type="button"><Share2 size={16} />Copy role link</button>
              </aside>
            </article>
          )}
        </div>
      </main>
    </>
  );
}

export default JobDetails;
