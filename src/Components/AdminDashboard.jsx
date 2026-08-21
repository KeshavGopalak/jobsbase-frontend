import { useEffect, useState } from "react";
import { Activity, BarChart3, Building2, CheckCircle2, CircleAlert, FileCheck2, LogOut, MessageSquare, RefreshCw, ShieldCheck, Users } from "lucide-react";
import { apiFetch } from "../api.js";
import "../styles/AdminDashboard.css";

const cards = [
  ["users", "Job hunters", Users, "teal"],
  ["businesses", "Businesses", Building2, "blue"],
  ["chats", "Conversations", MessageSquare, "amber"],
  ["reports", "Reports", CircleAlert, "rose"],
  ["pendingContent", "Awaiting review", FileCheck2, "violet"]
];

const date = (value) => value ? new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "-";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [content, setContent] = useState([]);
  const [reports, setReports] = useState([]);
  const [panel, setPanel] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = async (refresh = false) => {
    setError("");
    refresh ? setRefreshing(true) : setLoading(true);
    try {
      const responses = await Promise.all([apiFetch("/admin/dashboard"), apiFetch("/admin/content"), apiFetch("/admin/reports")]);
      const [dashboard, pending, reportList] = await Promise.all(responses.map((response) => response.json()));
      if (!responses[0].ok) throw new Error(dashboard.error || "Dashboard data could not be loaded");
      setData(dashboard); setContent(Array.isArray(pending) ? pending : []); setReports(Array.isArray(reportList) ? reportList : []);
    } catch (loadError) { setError(loadError.message || "Dashboard data could not be loaded"); }
    finally { setLoading(false); setRefreshing(false); }
  };

  useEffect(() => { load(); }, []);

  const moderate = async (id, status) => {
    try {
      const response = await apiFetch(`/admin/content/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      if (!response.ok) throw new Error("Content action failed");
      setNotice(status === "approved" ? "Content approved and published." : "Content rejected.");
      load(true);
    } catch (moderationError) { setError(moderationError.message); }
  };

  const metrics = data?.metrics || {};
  const recentUsers = data?.recentUsers || [];
  const recentBusinesses = data?.recentBusinesses || [];
  const recentChats = data?.recentChats || [];
  const recentReports = data?.recentReports || [];

  return <main className="admin-shell">
    <div className="admin-orb admin-orb-a" /><div className="admin-orb admin-orb-b" />
    <div className="admin-container">
      <header className="admin-header">
        <div><div className="admin-kicker"><ShieldCheck size={15} /> JobsBase operations</div><h1>Platform control center</h1><p>Track the health of your community, review content, and stay close to the activity that matters.</p></div>
        <div className="admin-actions"><span className="admin-live"><span /> Live data</span><button className="admin-refresh" onClick={() => load(true)} disabled={refreshing}><RefreshCw size={16} className={refreshing ? "spin" : ""} /> Refresh</button><a className="admin-logout" href="/logout"><LogOut size={16} /> Logout</a></div>
      </header>
      {error && <div className="admin-alert error"><CircleAlert size={18} /> {error}</div>}
      {notice && <div className="admin-alert success"><CheckCircle2 size={18} /> {notice}</div>}
      <nav className="admin-tabs">{["overview", "moderation", "reports"].map((item) => <button key={item} className={panel === item ? "active" : ""} onClick={() => setPanel(item)}>{item}</button>)}</nav>
      {loading ? <div className="admin-loading"><RefreshCw className="spin" size={22} /> Loading platform data...</div> : <>
        {panel === "overview" && <>
          <section className="admin-metrics">{cards.map(([key, label, Icon, tone]) => <article className={`metric ${tone}`} key={key}><span className="metric-icon"><Icon size={19} /></span><div><small>{label}</small><strong>{metrics[key] || 0}</strong></div></article>)}</section>
          <section className="admin-grid main-grid">
            <article className="admin-panel"><div className="panel-title"><div><small><Activity size={13} /> Platform pulse</small><h2>Recent movement</h2></div><BarChart3 size={20} /></div><div className="activity"><div><i className="dot teal" /><p><strong>{recentUsers.length ? `${recentUsers.length} new accounts` : "No recent registrations"}</strong><span>Job hunter signups</span></p><time>{date(recentUsers[0]?.createdAt)}</time></div><div><i className="dot blue" /><p><strong>{recentBusinesses.length ? `${recentBusinesses.length} businesses joined` : "No recent businesses"}</strong><span>Hiring network growth</span></p><time>{date(recentBusinesses[0]?.createdAt)}</time></div><div><i className="dot amber" /><p><strong>{recentChats.length ? `${recentChats.length} active threads` : "No recent chats"}</strong><span>Conversation activity</span></p><time>{date(recentChats[0]?.updatedAt)}</time></div></div></article>
            <article className="admin-panel"><div className="panel-title"><div><small>Latest</small><h2>New accounts</h2></div><Users size={20} /></div><div className="mini-list">{recentUsers.length ? recentUsers.map((user) => <div className="mini-row" key={user._id}><b className="avatar teal">{user.firstname?.[0] || "U"}</b><p><strong>{user.firstname} {user.lastname}</strong><span>{user.email}</span></p><time>{date(user.createdAt)}</time></div>) : <em>No recent users.</em>}</div></article>
          </section>
          <section className="admin-grid"><article className="admin-panel"><div className="panel-title"><div><small>Hiring network</small><h2>Businesses</h2></div><Building2 size={20} /></div><div className="mini-list">{recentBusinesses.length ? recentBusinesses.map((business) => <div className="mini-row" key={business._id}><b className="avatar blue">{business.name?.[0] || "B"}</b><p><strong>{business.name}</strong><span>{business.email}</span></p><time>{date(business.createdAt)}</time></div>) : <em>No recent businesses.</em>}</div></article><article className="admin-panel"><div className="panel-title"><div><small>Trust and safety</small><h2>Report queue</h2></div><CircleAlert size={20} /></div><div className="mini-list">{recentReports.length ? recentReports.map((report) => <div className="report-row" key={report._id}><p><strong>{report.subject}</strong><span>{date(report.createdAt)}</span></p><b className={`status ${report.status}`}>{report.status}</b></div>) : <em>No reports yet.</em>}</div></article></section>
        </>}
        {panel === "moderation" && <section className="admin-panel standalone"><div className="panel-title"><div><small><FileCheck2 size={13} /> Review queue</small><h2>Content waiting for approval</h2></div><b className="queue">{content.length} pending</b></div>{content.length ? content.map((item) => <div className="moderation-row" key={item._id}><b className="content-mark">{item.category?.[0]?.toUpperCase() || "C"}</b><div className="moderation-copy"><strong>{item.title}</strong><p>{item.description}</p><small>{item.category} · {item.fileName || "uploaded content"}</small></div><div className="moderation-buttons"><button onClick={() => moderate(item._id, "approved")}>Approve</button><button onClick={() => moderate(item._id, "rejected")}>Reject</button></div></div>) : <em>Nothing is waiting for review.</em>}</section>}
        {panel === "reports" && <section className="admin-panel standalone"><div className="panel-title"><div><small><CircleAlert size={13} /> Trust and safety</small><h2>Reported activity</h2></div><b className="queue">{reports.length} total</b></div>{reports.length ? reports.map((report) => <div className="full-report" key={report._id}><div><strong>{report.subject}</strong><p>{report.description}</p></div><div><b className={`status ${report.status}`}>{report.status}</b><small>{date(report.createdAt)}</small></div></div>) : <em>No reports have been submitted.</em>}</section>}
      </>}
    </div>
  </main>;
}
