import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, BarChart3, BriefcaseBusiness, CheckCircle2, CircleAlert, FileText, GraduationCap, MessageSquare, Plus, Users } from "lucide-react";
import { Link } from "react-router-dom";
import BusinessNavbar from "./BusinessNavbar.jsx";
import { apiFetch } from "../../api.js";
import "../../styles/BusinessAnalytics.css";

const timeframes = ["7 Days", "30 Days", "3 Months", "1 Year"];
const chartModes = ["Views", "Applications", "Applicants"];
const sampleSeries = [42, 55, 48, 68, 61, 76, 82, 73, 91, 84, 99, 108];
const number = (value) => new Intl.NumberFormat().format(value || 0);
const rate = (applications, views) => views ? `${Math.round((applications / views) * 100)}%` : "Not tracked";

function MetricCard({ icon: Icon, label, value, detail, tone }) {
  return <article className={`analytics-metric ${tone}`}><span className="analytics-metric-icon"><Icon size={19} /></span><div><small>{label}</small><strong>{value}</strong><span>{detail}</span></div></article>;
}

export default function BusinessAnalytics() {
  const businessId = JSON.parse(localStorage.getItem("id") || "null");
  const [jobs, setJobs] = useState([]);
  const [applicationMap, setApplicationMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [timeframe, setTimeframe] = useState("30 Days");
  const [chartMode, setChartMode] = useState("Applications");

  useEffect(() => {
    const loadAnalytics = async () => {
      if (!businessId) { setError("Business account not found. Please sign in again."); setLoading(false); return; }
      try {
        const jobsResponse = await apiFetch(`/jobs?businessId=${encodeURIComponent(businessId)}`);
        const jobData = await jobsResponse.json();
        if (!jobsResponse.ok) throw new Error(jobData.error || "Jobs could not be loaded");
        const ownedJobs = Array.isArray(jobData) ? jobData : [];
        const applications = await Promise.all(ownedJobs.map(async (job) => {
          const response = await apiFetch(`/jobs_business/${job._id}`);
          const data = await response.json();
          return [job._id, Array.isArray(data.applicants) ? data.applicants : []];
        }));
        setJobs(ownedJobs); setApplicationMap(Object.fromEntries(applications));
      } catch (loadError) { setError(loadError.message || "Analytics could not be loaded"); }
      finally { setLoading(false); }
    };
    loadAnalytics();
  }, [businessId]);

  const rows = useMemo(() => jobs.map((job) => { const applicants = applicationMap[job._id] || []; return { ...job, applications: applicants.length, applicants: new Set(applicants.map((item) => item.userId || item.email)).size, views: null }; }), [jobs, applicationMap]);
  const allApplications = rows.reduce((total, job) => total + job.applications, 0);
  const uniqueApplicants = new Set(Object.values(applicationMap).flat().map((item) => item.userId || item.email)).size;
  const activeJobs = rows.length;
  const topJobs = [...rows].sort((a, b) => b.applications - a.applications).slice(0, 3);
  const hasData = rows.length > 0;
  const chartMax = Math.max(...sampleSeries);

  return <><BusinessNavbar /><main className="analytics-page"><div className="analytics-inner"><header className="analytics-header"><div><span className="analytics-kicker"><BarChart3 size={14} /> Track performance</span><h1>Know what is moving.</h1><p>See how your roles are performing and where candidates are entering your hiring funnel.</p></div><Link className="analytics-primary-action" to="/business/post-job"><Plus size={16} /> Post a job</Link></header>{error && <div className="analytics-alert"><CircleAlert size={17} /> {error}</div>}{loading ? <div className="analytics-loading">Loading your performance data...</div> : !hasData ? <section className="analytics-empty"><span><BarChart3 size={25} /></span><h2>No analytics available yet</h2><p>Post a job and start receiving applicants to see your performance data here.</p><Link className="analytics-primary-action" to="/business/post-job"><Plus size={16} /> Post a job</Link></section> : <><section className="analytics-metrics"><MetricCard icon={BarChart3} label="Job views" value="Not tracked" detail="Add view tracking to measure this" tone="teal" /><MetricCard icon={FileText} label="Applications" value={number(allApplications)} detail="Across your posted roles" tone="blue" /><MetricCard icon={Users} label="Unique applicants" value={number(uniqueApplicants)} detail="Matched by account or email" tone="amber" /><MetricCard icon={BriefcaseBusiness} label="Active jobs" value={number(activeJobs)} detail="Currently posted roles" tone="violet" /><MetricCard icon={MessageSquare} label="Interviews" value="Not tracked" detail="Interview stages are not stored yet" tone="rose" /><MetricCard icon={CheckCircle2} label="Hires" value="Not tracked" detail="Hiring outcomes are not stored yet" tone="green" /></section><section className="analytics-panel analytics-chart-panel"><div className="analytics-panel-header"><div><span className="analytics-kicker">Performance overview</span><h2>Hiring activity</h2><p>{chartMode} trend · sample series until event tracking is connected</p></div><div className="analytics-controls"><div className="analytics-segment">{chartModes.map((mode) => <button className={chartMode === mode ? "active" : ""} key={mode} onClick={() => setChartMode(mode)}>{mode}</button>)}</div><select value={timeframe} onChange={(event) => setTimeframe(event.target.value)}>{timeframes.map((item) => <option key={item}>{item}</option>)}</select></div></div><div className="analytics-chart"><div className="chart-y-axis"><span>{chartMax}</span><span>{Math.round(chartMax * .66)}</span><span>{Math.round(chartMax * .33)}</span><span>0</span></div><div className="chart-bars">{sampleSeries.map((value, index) => <div className="chart-column" key={`${value}-${index}`}><span style={{ height: `${(value / chartMax) * 100}%` }} title={`${value} ${chartMode.toLowerCase()}`} /><small>{index % 2 === 0 ? `${index + 1} ${timeframe === "1 Year" ? "mo" : "Jun"}` : ""}</small></div>)}</div></div></section><section className="analytics-panel"><div className="analytics-panel-header"><div><span className="analytics-kicker">Your roles</span><h2>Job performance</h2><p>Application activity across your own job postings.</p></div><Link className="analytics-text-link" to="/business/manage-jobs">Manage jobs <ArrowUpRight size={15} /></Link></div><div className="analytics-job-table"><div className="analytics-job-row analytics-job-head"><span>Job</span><span>Applications</span><span>Applicants</span><span>Rate</span><span>Status</span></div>{rows.map((job) => <div className="analytics-job-row" key={job._id}><strong>{job.title}<small>{job.location || "Location flexible"} · Posted {new Date(job.createdAt).toLocaleDateString()}</small></strong><span>{number(job.applications)}</span><span>{number(job.applicants)}</span><span>{rate(job.applications, job.views)}</span><b className="analytics-status">Active</b></div>)}</div></section><section className="analytics-bottom-grid"><article className="analytics-panel"><div className="analytics-panel-header"><div><span className="analytics-kicker">Hiring pipeline</span><h2>Applicant funnel</h2></div><Users size={20} /></div><div className="funnel"><div style={{ width: "100%" }}><span>Views <b>Not tracked</b></span></div><div style={{ width: "82%" }}><span>Applications <b>{number(allApplications)}</b></span></div><div style={{ width: "64%" }}><span>Shortlisted <b>Not tracked</b></span></div><div style={{ width: "48%" }}><span>Interviews <b>Not tracked</b></span></div><div style={{ width: "32%" }}><span>Hired <b>Not tracked</b></span></div></div></article><article className="analytics-panel"><div className="analytics-panel-header"><div><span className="analytics-kicker">Standouts</span><h2>Top performing jobs</h2></div><GraduationCap size={20} /></div><div className="top-jobs">{topJobs.map((job, index) => <div className="top-job" key={job._id}><strong>0{index + 1}</strong><div><b>{job.title}</b><small>{number(job.applications)} applications · {number(job.applicants)} applicants</small></div><ArrowUpRight size={15} /></div>)}</div></article></section></>}</div></main></>;
}
