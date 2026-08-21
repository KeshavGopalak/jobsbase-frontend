import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Building2, CheckCircle2, LockKeyhole, Mail } from "lucide-react";
import Navbar from "./Navbar";
import { API_URL } from "../../api.js";
import "../../styles/SignIn.css";

export default function SignIn() {
  const [accountType, setAccountType] = useState("individual");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError(""); setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${accountType === "business" ? "busilogin" : "login"}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || data.message || "Unable to sign in");
      localStorage.setItem("user", JSON.stringify({ firstname: data.userName, _id: data.id, role: data.role }));
      localStorage.setItem("id", JSON.stringify(data.id)); localStorage.setItem("authToken", data.token);
      sessionStorage.setItem("ut", JSON.stringify(data.ut)); sessionStorage.setItem("email", JSON.stringify(data.email));
      window.location.assign(data.ut === "admin" ? "/admin" : data.ut === "business" ? "/business" : "/home");
    } catch (submitError) { setError(submitError.message || "Unable to sign in"); }
    finally { setLoading(false); }
  };

  const business = accountType === "business";
  return <><Navbar /><main className="signin-page"><section className="signin-layout"><div className="signin-intro"><span className="signin-eyebrow"><CheckCircle2 size={15} /> Your next move starts here</span><h1>Find the work that fits your ambition.</h1><p>JobsBase brings job hunters and growing businesses into the same focused workspace.</p><div className="signin-points"><span><BriefcaseBusiness size={17} /> Discover real opportunities</span><span><Building2 size={17} /> Meet teams that are hiring</span></div></div><div className="signin-panel"><div className="signin-panel-head"><span className="signin-icon">{business ? <Building2 size={22} /> : <BriefcaseBusiness size={22} />}</span><div><span className="signin-kicker">Welcome back</span><h2>Sign in to JobsBase</h2></div></div><div className="signin-switch"><button className={!business ? "active" : ""} onClick={() => { setAccountType("individual"); setError(""); }} type="button">Job hunter</button><button className={business ? "active" : ""} onClick={() => { setAccountType("business"); setError(""); }} type="button">Business</button></div>{error && <div className="signin-error" role="alert">{error}</div>}<form onSubmit={submit}><label>Email address<div className="signin-input"><Mail size={17} /><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={business ? "team@company.com" : "you@example.com"} required /></div></label><label>Password<div className="signin-input"><LockKeyhole size={17} /><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /></div></label><button className="signin-submit" type="submit" disabled={loading}>{loading ? "Signing in..." : <>Continue <ArrowRight size={17} /></>}</button></form><p className="signin-footer">New to JobsBase? <Link to={business ? "/business-signup" : "/individual-signup"}>Create an account</Link></p></div></section></main></>;
}
