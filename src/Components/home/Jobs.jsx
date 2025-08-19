import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import Navb from "./HomeNav";
import "../../styles/jobs.css";
import 'bootstrap/dist/css/bootstrap.min.css';

const Jobs = () => {
  const [jobs, setJobs] = React.useState([]);
  const [filteredJobs, setFilteredJobs] = React.useState([]);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedLocation, setSelectedLocation] = React.useState("");
  const [selectedSalaryRange, setSelectedSalaryRange] = React.useState("");
  const [selectedSkills, setSelectedSkills] = React.useState("");
  const [sortBy, setSortBy] = React.useState("recent");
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

  const locations = [...new Set(jobs.map(job => job.location))];
  const skills = [...new Set(jobs.map(job => job.skills))];
  const salaryRanges = ["All", "0-30k", "30k-60k", "60k-100k", "100k+"];

  React.useEffect(() => {
    const fetchJobs = async () => {
      const response = await fetch("https://7z5574jm-9000.use.devtunnels.ms/jobs");
      const data = await response.json();
      setJobs(data);
      setFilteredJobs(data);
    };
    fetchJobs();
  }, []);

  React.useEffect(() => {
    let result = [...jobs];
    if (searchTerm) {
      result = result.filter(
        job =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.skills.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedLocation) {
      result = result.filter(job => job.location === selectedLocation);
    }
    if (selectedSkills) {
      result = result.filter(job => job.skills === selectedSkills);
    }
    if (selectedSalaryRange && selectedSalaryRange !== "All") {
      const ranges = {
        "0-30k": [0, 30000],
        "30k-60k": [30000, 60000],
        "60k-100k": [60000, 100000],
        "100k+": [100000, Infinity],
      };
      const [min, max] = ranges[selectedSalaryRange];
      result = result.filter(job => {
        const salary = parseInt(job.salary.replace(/[^0-9]/g, ""));
        return salary >= min && salary < max;
      });
    }
    switch (sortBy) {
      case "recent":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "salary-high":
        result.sort(
          (a, b) =>
            parseInt(b.salary.replace(/[^0-9]/g, "")) -
            parseInt(a.salary.replace(/[^0-9]/g, ""))
        );
        break;
      case "salary-low":
        result.sort(
          (a, b) =>
            parseInt(a.salary.replace(/[^0-9]/g, "")) -
            parseInt(b.salary.replace(/[^0-9]/g, ""))
        );
        break;
    }
    setFilteredJobs(result);
  }, [jobs, searchTerm, selectedLocation, selectedSalaryRange, selectedSkills, sortBy]);

  return (
    <>
      <Navb />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        {/* Hero Section */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <h1 className="display-4 fw-bold text-primary mb-3">Find Your Dream Job</h1>
          <p className="lead text-secondary">Explore exciting opportunities tailored just for you</p>
        </motion.header>

        {/* Filters Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card shadow-lg mb-5 p-4 bg-body rounded"
        >
          <div className="row g-3">
            <div className="col-12">
              <div className="input-group">
                <span className="input-group-text bg-primary text-white">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Search jobs, companies, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="col-md-3">
              <select
                className="form-select"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={selectedSalaryRange}
                onChange={(e) => setSelectedSalaryRange(e.target.value)}
              >
                <option value="">All Salary Ranges</option>
                {salaryRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={selectedSkills}
                onChange={(e) => setSelectedSkills(e.target.value)}
              >
                <option value="">All Skills</option>
                {skills.map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recent">Most Recent</option>
                <option value="salary-high">Salary: High to Low</option>
                <option value="salary-low">Salary: Low to High</option>
              </select>
            </div>
          </div>
        </motion.section>

        {/* Jobs Grid */}
        <section className="row g-4">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job._id}
              className="col-md-6 col-lg-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="card shadow-lg h-100 bg-body rounded">
                <div className="card-body d-flex flex-column">
                  <header className="mb-3 border-bottom pb-2">
                    <h2 className="h5 fw-bold text-primary mb-1">{job.title}</h2>
                    <h3 className="h6 text-secondary mb-1">{job.name}</h3>
                    <p className="mb-1 text-muted">
                      <i className="bi bi-geo-alt-fill me-1"></i>{job.location}
                    </p>
                    <p className="fw-semibold text-success mb-0">
                      <i className="bi bi-currency-dollar me-1"></i>{job.salary}
                    </p>
                  </header>

                  <div className="mb-3 flex-grow-1">
                    <p className="text-muted mb-2">
                      {job.description.substring(0, 120)}...
                    </p>
                    <div className="d-flex flex-wrap gap-1 mb-2">
                      {job.skills.split(",").slice(0, 3).map((skill, idx) => (
                        <span key={idx} className="badge bg-info text-dark px-2 py-1 small">
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                    <p className="small text-muted mb-0">
                      <i className="bi bi-clock-fill me-1"></i>
                      Posted: {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <NavLink 
                      to={`/jobs/${job._id}`} 
                      className="btn btn-warning w-100 fw-bold shadow-sm"
                    >
                      <i className="bi bi-lightning-charge-fill me-2"></i>
                      View Details
                    </NavLink>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </section>

        {filteredJobs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-5"
          >
            <div className="alert alert-info">
              <i className="bi bi-info-circle-fill me-2"></i>
              No jobs found matching your criteria. Try adjusting your filters.
            </div>
          </motion.div>
        )}
      </main>
    </>
  );
};

export default Jobs;
