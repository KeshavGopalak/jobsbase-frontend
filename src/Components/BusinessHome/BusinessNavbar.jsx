import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BarChart3, Bell, BriefcaseBusiness, Building2, FileText, Menu, MessageCircle, Moon, Plus, Sun, User, X } from "lucide-react";
import { useEffect } from "react";

export default function BusinessNavbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("business-dark-mode") === "true");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  useEffect(() => { document.body.classList.toggle("dark-mode", dark); }, [dark]);
  const toggleDark = () => { const next = !dark; setDark(next); localStorage.setItem("business-dark-mode", String(next)); };
  const close = () => setOpen(false);
  return <header className="site-nav"><div className="site-nav-inner"><Link className="site-brand" to="/business" onClick={close}><span className="brand-mark"><Building2 size={18} /></span>{user?.firstname || "Business"}</Link><button className="site-menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={20} /> : <Menu size={20} />}</button><nav className={`site-links business-links ${open ? "open" : ""}`}><NavLink to="/business" onClick={close}>Dashboard</NavLink><NavLink to="/business/post-job" onClick={close}><Plus size={16} /> Post job</NavLink><NavLink to="/business/manage-jobs" onClick={close}><BriefcaseBusiness size={16} /> Jobs</NavLink><NavLink to="/business/analytics" onClick={close}><BarChart3 size={16} /> Analytics</NavLink><NavLink to="/business/chat" onClick={close}><MessageCircle size={16} /> Messages</NavLink><NavLink to="/business/upload" onClick={close}><FileText size={16} /> Courses</NavLink><NavLink to="/business/report" onClick={close}><Bell size={16} /> Reports</NavLink><NavLink to="/business/profile" onClick={close}><User size={16} /> Profile</NavLink><NavLink className="site-logout" to="/logout" onClick={close}>Log out</NavLink><button className="site-theme-toggle" onClick={toggleDark}>{dark ? <Sun size={16} /> : <Moon size={16} />}{dark ? "Light" : "Dark"}</button></nav></div></header>;
}
