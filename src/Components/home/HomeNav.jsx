import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Bell, Briefcase, ChevronDown, Menu, MessageCircle, Moon, Sun, Upload, User, Users, X } from "lucide-react";
import { useEffect } from "react";

export default function HomeNav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("darkMode") === "true");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const name = user?.firstname || "Account";
  useEffect(() => { document.body.classList.toggle("dark-mode", dark); }, [dark]);
  const toggleDark = () => { const next = !dark; setDark(next); localStorage.setItem("darkMode", String(next)); };
  const close = () => setOpen(false);
  return <header className="site-nav"><div className="site-nav-inner"><Link className="site-brand" to="/home" onClick={close}><span className="brand-mark">J</span>JobsBase</Link><button className="site-menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={20} /> : <Menu size={20} />}</button><nav className={`site-links user-links ${open ? "open" : ""}`}><NavLink to="/home" onClick={close}>Home</NavLink><NavLink to="/jobs" onClick={close}><Briefcase size={16} /> Find jobs</NavLink><NavLink to="/content" onClick={close}><Upload size={16} /> Courses</NavLink><NavLink to="/chat" onClick={close}><MessageCircle size={16} /> Messages</NavLink><NavLink to="/notifications" onClick={close}><Bell size={16} /> Notifications</NavLink><NavLink to="/follow" onClick={close}><Users size={16} /> Network</NavLink><NavLink to="/profile" onClick={close}><User size={16} /> {name}</NavLink><NavLink className="site-logout" to="/logout" onClick={close}>Log out</NavLink><button className="site-theme-toggle" onClick={toggleDark}>{dark ? <Sun size={16} /> : <Moon size={16} />}{dark ? "Light" : "Dark"}</button></nav></div></header>;
}
