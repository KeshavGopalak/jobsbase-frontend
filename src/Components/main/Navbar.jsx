import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("darkMode") === "true");
  const toggleDark = () => { const next = !dark; setDark(next); document.body.classList.toggle("dark-mode", next); localStorage.setItem("darkMode", String(next)); };
  const close = () => setOpen(false);
  return <header className="site-nav"><div className="site-nav-inner"><Link className="site-brand" to="/" onClick={close}><span className="brand-mark">J</span>JobsBase</Link><button className="site-menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={20} /> : <Menu size={20} />}</button><nav className={`site-links ${open ? "open" : ""}`}><NavLink to="/login" onClick={close}>Sign in</NavLink><NavLink to="/about" onClick={close}>About</NavLink><button className="site-theme-toggle" onClick={toggleDark}>{dark ? <Sun size={16} /> : <Moon size={16} />}{dark ? "Light" : "Dark"}</button></nav></div></header>;
}
