import { useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, Clock3, DollarSign, MapPin, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Navb from "./HomeNav";
import { API_URL } from "../../api.js";
import "../../styles/Jobs.css";

const salaryRanges = { "0-30k": [0, 30000], "30k-60k": [30000, 60000], "60k-100k": [60000, 100000], "100k+": [100000, Infinity] };
const salaryValue = (salary) => Number.parseInt(String(salary || "").replace(/[^0-9]/g, ""), 10) || 0;

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [skill, setSkill] = useState("");
  const [salary, setSalary] = useState("");
  const [sort, setSort] = useState("recent");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/jobs`).then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.error || "Jobs could not be loaded"); setJobs(Array.isArray(data) ? data : []); }).catch((loadError) => setError(loadError.message)).finally(() => setLoading(false));
  }, []);

  const locations = useMemo(() => [...new Set(jobs.map((job) => job.location).filter(Boolean))], [jobs]);
  const skills = useMemo(() => [...new Set(jobs.flatMap((job) => String(job.skills || "").split(",").map((item) => item.trim()).filter(Boolean)))], [jobs]);
  const filteredJobs = useMemo(() => {
    const query = search.toLowerCase().trim();
    const result = jobs.filter((job) => { const searchable = `${job.title} ${job.name} ${job.skills} ${job.description}`.toLowerCase(); const range = salaryRanges[salary]; const amount = salaryValue(job.salary); return (!query || searchable.includes(query)) && (!location || job.location === location) && (!skill || String(job.skills || "").split(",").map((item) => item.trim()).includes(skill)) && (!range || (amount >= range[0] && amount < range[1])); });
    return result.sort((a, b) => sort === "recent" ? new Date(b.createdAt) - new Date(a.createdAt) : sort === "salary-high" ? salaryValue(b.salary) - salaryValue(a.salary) : salaryValue(a.salary) - salaryValue(b.salary));
  }, [jobs, search, location, skill, salary, sort]);

  return <><Navb /><main className="jobs-workspace"><div className="jobs-inner"><header className="jobs-page-header"><div><span className="jobs-kicker"><Sparkles size={14} /> Find your next move</span><h1>Find a job that fits.</h1><p>Search open roles from businesses hiring on JobsBase.</p></div><div className="jobs-summary"><strong>{filteredJobs.length}</strong><span>roles available</span></div></header><section className="jobs-toolbar"><div className="jobs-search"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search roles, companies, or skills" /></div><div className="jobs-filters"><label><MapPin size={15} /><select value={location} onChange={(event) => setLocation(event.target.value)}><option value="">All locations</option>{locations.map((item) => <option key={item}>{item}</option>)}</select></label><label><SlidersHorizontal size={15} /><select value={salary} onChange={(event) => setSalary(event.target.value)}><option value="">Any salary</option>{Object.keys(salaryRanges).map((item) => <option key={item}>{item}</option>)}</select></label><label><BriefcaseBusiness size={15} /><select value={skill} onChange={(event) => setSkill(event.target.value)}><option value="">All skills</option>{skills.map((item) => <option key={item}>{item}</option>)}</select></label><select className="jobs-sort" value={sort} onChange={(event) => setSort(event.target.value)}><option value="recent">Newest first</option><option value="salary-high">Highest salary</option><option value="salary-low">Lowest salary</option></select></div></section>{error && <div className="alert alert-danger">{error}</div>}{loading ? <div className="jobs-empty"><BriefcaseBusiness size={26} /><p>Loading open roles...</p></div> : filteredJobs.length === 0 ? <div className="jobs-empty"><Search size={26} /><h2>No roles match those filters</h2><p>Try a broader search or clear one of the filters.</p></div> : <section className="jobs-grid-new">{filteredJobs.map((job) => <article className="job-card-new" key={job._id}><div className="job-card-top"><span className="company-mark">{job.name?.[0] || "J"}</span><span className="job-posted"><Clock3 size={13} /> {new Date(job.createdAt).toLocaleDateString()}</span></div><h2>{job.title}</h2><p className="job-company">{job.name || "JobsBase company"}</p><div className="job-meta"><span><MapPin size={15} /> {job.location || "Location flexible"}</span><span><DollarSign size={15} /> {job.salary || "Salary not listed"}</span></div><p className="job-excerpt">{String(job.description || "").slice(0, 150)}{String(job.description || "").length > 150 ? "..." : ""}</p><div className="job-tags">{String(job.skills || "").split(",").slice(0, 4).map((item) => item.trim()).filter(Boolean).map((item) => <span key={item}>{item}</span>)}</div><Link className="job-view-button" to={`/jobs/${job._id}`}>View role <span>→</span></Link></article>)}</section>}</div></main></>;
}
