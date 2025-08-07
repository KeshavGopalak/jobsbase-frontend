import React from "react";
import Navb from "./HomeNav";
import "../../styles/jobs.css";

const Jobs = () => {
  const [jobs, setJobs] = React.useState([]);
  const [filteredJobs, setFilteredJobs] = React.useState([]);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedLocation, setSelectedLocation] = React.useState("");
  const [selectedSalaryRange, setSelectedSalaryRange] = React.useState("");
  const [selectedSkills, setSelectedSkills] = React.useState("");
  const [sortBy, setSortBy] = React.useState("recent");

  // Get unique locations and skills for filters
  const locations = [...new Set(jobs.map(job => job.location))];
  const skills = [...new Set(jobs.map(job => job.skills))];

  const salaryRanges = [
    "All",
    "0-30k",
    "30k-60k",
    "60k-100k",
    "100k+"
  ];

  React.useEffect(() => {
    // Fetch jobs from an API or use a static list
    const fetchJobs = async () => {
      const response = await fetch("https://7z5574jm-9000.use.devtunnels.ms/jobs")
      const data = await response.json();
      setJobs(data);
      setFilteredJobs(data);
    };

    fetchJobs();
  }, []);

  // Filter and sort jobs
  React.useEffect(() => {
    let result = [...jobs];
    
    // Search filter
    if (searchTerm) {
      result = result.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Location filter
    if (selectedLocation) {
      result = result.filter(job => job.location === selectedLocation);
    }

    // Skills filter
    if (selectedSkills) {
      result = result.filter(job => job.skills === selectedSkills);
    }

    // Salary range filter
    if (selectedSalaryRange && selectedSalaryRange !== "All") {
      const ranges = {
        "0-30k": [0, 30000],
        "30k-60k": [30000, 60000],
        "60k-100k": [60000, 100000],
        "100k+": [100000, Infinity]
      };
      const [min, max] = ranges[selectedSalaryRange];
      result = result.filter(job => {
        const salary = parseInt(job.salary.replace(/[^0-9]/g, ""));
        return salary >= min && salary < max;
      });
    }

    // Sorting
    switch (sortBy) {
      case "recent":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "salary-high":
        result.sort((a, b) => parseInt(b.salary.replace(/[^0-9]/g, "")) - parseInt(a.salary.replace(/[^0-9]/g, "")));
        break;
      case "salary-low":
        result.sort((a, b) => parseInt(a.salary.replace(/[^0-9]/g, "")) - parseInt(b.salary.replace(/[^0-9]/g, "")));
        break;
    }

    setFilteredJobs(result);
  }, [jobs, searchTerm, selectedLocation, selectedSalaryRange, selectedSkills, sortBy]);

  return (
    <>
    <Navb></Navb>
    <div className="jobs-page">
      <header className="jobs-hero">
        <h1>Find Your Dream Job</h1>
        <p>Explore exciting opportunities tailored just for you</p>
      </header>

      <div className="filters-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search jobs, companies, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters">
          <select 
            value={selectedLocation} 
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="filter-select"
          >
            <option value="">All Locations</option>
            {locations.map(location => (
              <option key={location} value={location}>{location}</option>
            ))}
          </select>

          <select 
            value={selectedSalaryRange} 
            onChange={(e) => setSelectedSalaryRange(e.target.value)}
            className="filter-select"
          >
            <option value="">All Salary Ranges</option>
            {salaryRanges.map(range => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>

          <select 
            value={selectedSkills} 
            onChange={(e) => setSelectedSkills(e.target.value)}
            className="filter-select"
          >
            <option value="">All Skills</option>
            {skills.map(skill => (
              <option key={skill} value={skill}>{skill}</option>
            ))}
          </select>

          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="recent">Most Recent</option>
            <option value="salary-high">Salary: High to Low</option>
            <option value="salary-low">Salary: Low to High</option>
          </select>
        </div>
      </div>

      <div className="jobs-grid">
        {filteredJobs.map((job) => (
          <div className="job-card" key={job._id}>
            <h2>{job.title}</h2>
            <p className="company">{job.name}</p>
            <p className="location">{job.location}</p>
            <p className="salary">Salary: {job.salary}</p>
            <p className="skills">Skills: {job.skills}</p>
            <p className="description">{job.description.substring(0, 150)}...</p>
            <p className="posted-date">Posted: {new Date(job.createdAt).toLocaleDateString()}</p>
            <a href={`/jobs/${job._id}`} className="view-details">
              <button className="apply-btn">Quick Apply</button>
            </a>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default Jobs;