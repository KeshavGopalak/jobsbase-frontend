import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";

import SignIn from "./Components/main/Signin.jsx";
import AboutUs from "./Components/main/AboutUs.jsx";
import BusinessHome from "./Components/BusinessHome/HomePage.jsx";
import Profile from "./Components/home/Profile.jsx";
import Logout from "./logout.jsx";
import Home from "./Components/main/Home.jsx";
import SignUp from "./Components/main/Signup_invid.jsx";
import SignUpBusi from "./Components/main/Signup_business.jsx";
import Feed from "./Components/home/Feed.jsx";
import Video_view from "./Components/Video_view.jsx";
import SignedInHomePage from "./Components/home/SignedInHomePage.jsx";
import Jobs from "./Components/home/Jobs.jsx";
import Notifications from "./Components/home/Notifications.jsx";
import Upload from "./Components/home/Upload.jsx";
import Report from "./Components/home/Report.jsx";
import Chat from "./Components/home/Chat.jsx";
import Follow from "./Components/home/Follow.jsx";
import PostJob from "./Components/BusinessHome/PostJob.jsx";
import BusinessChat from "./Components/BusinessHome/BusinessChat.jsx";
import BusinessUpload from "./Components/BusinessHome/BusinessUpload.jsx";
import BusinessReport from "./Components/BusinessHome/BusinessReport.jsx";
import BusinessProfile from "./Components/BusinessHome/BusinessProfile.jsx";
import JobDetails from "./Components/home/JobDetails.jsx";
import JobApply from "./Components/home/JobApply.jsx";
import ManageApplicants from "./Components/BusinessHome/ManageApplicants.jsx";
import ManageJobs from "./Components/BusinessHome/ManageJobs.jsx";
import TestingGrounds from "./Components/BusinessHome/TestingGrounds.jsx";
import AdminDashboard from "./Components/AdminDashboard.jsx";
import Content from "./Components/home/Content.jsx";
import BusinessAnalytics from "./Components/BusinessHome/BusinessAnalytics.jsx";

// ------------------------
// SAFE Request()
// ------------------------
async function Request() {
  try {
    const response = await fetch(
      "https://jobsbase-backend.onrender.com/",
      { method: "GET" }
    );

    if (!response.ok) {
      console.warn("API returned:", response.status);
      return;
    }

    await response.json();
  } catch (error) {
    console.warn("Fetch failed:", error.message);
  }
}

// Helper function to parse session storage value
const getSessionValue = (key) => {
  const value = sessionStorage.getItem(key);
  try {
    return value ? JSON.parse(value) : null;
  } catch {
    return value;
  }
};

const getHomePath = (userType) => userType === "admin" ? "/admin" : userType === "business" ? "/business" : "/home";

// Auth Redirect Route
const AuthRedirectRoute = ({ children }) => {
  const email = getSessionValue("email");
  const userType = getSessionValue("ut");

  if (email && userType) {
    return <Navigate to={getHomePath(userType)} replace />;
  }

  return children;
};

// User Protected Route
const ProtectedRoute = ({ children }) => {
  const email = getSessionValue("email");
  const userType = getSessionValue("ut");

  if (!email || !userType) return <Navigate to="/login" />;

  if (userType === "business") return <Navigate to="/business" replace />;

  return children;
};

// Root redirect
const RootRedirect = () => {
  const email = getSessionValue("email");
  const userType = getSessionValue("ut");

  if (email && userType) {
    return <Navigate to={getHomePath(userType)} replace />;
  }
  return <Home />;
};

// Business Protected Route
const BusinessProtectedRoute = ({ children }) => {
  const email = getSessionValue("email");
  const userType = getSessionValue("ut");

  if (!email || !userType) return <Navigate to="/login" />;

  if (userType !== "business") return <Navigate to="/home" replace />;

  return children;
};

const AdminProtectedRoute = ({ children }) => {
  const userType = getSessionValue("ut");
  const token = localStorage.getItem("authToken");
  if (!token || userType !== "admin") return <Navigate to="/login" replace />;
  return children;
};

function App() {
  // ------------------------
  // FIX: Run Request only 1 time
  // ------------------------
  useEffect(() => {
    Request();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<AuthRedirectRoute><SignIn /></AuthRedirectRoute>} />
        <Route path="/individual-signup" element={<AuthRedirectRoute><SignUp /></AuthRedirectRoute>} />
        <Route path="/business-signup" element={<AuthRedirectRoute><SignUpBusi /></AuthRedirectRoute>} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/logout" element={<Logout />} />

        {/* Protected user routes */}
        <Route path="/feed" element={<ProtectedRoute><Feed /></ProtectedRoute>} />
        <Route path="/vid:id" element={<ProtectedRoute><Video_view /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/home" element={<ProtectedRoute><SignedInHomePage /></ProtectedRoute>} />
        <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
        <Route path="/jobs/:id" element={<ProtectedRoute><JobDetails /></ProtectedRoute>} />
        <Route path="/apply/:id" element={<ProtectedRoute><JobApply /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
        <Route path="/upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
        <Route path="/report" element={<ProtectedRoute><Report /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/follow" element={<ProtectedRoute><Follow /></ProtectedRoute>} />
        <Route path="/content" element={<ProtectedRoute><Content /></ProtectedRoute>} />
        <Route path="/admin" element={<AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>} />

        {/* Business only */}
        <Route path="/business" element={<BusinessProtectedRoute><BusinessHome /></BusinessProtectedRoute>} />
        <Route path="/business/post-job" element={<BusinessProtectedRoute><PostJob /></BusinessProtectedRoute>} />
        <Route path="/business/chat/:id" element={<BusinessProtectedRoute><BusinessChat /></BusinessProtectedRoute>} />
        <Route path="/business/chat" element={<BusinessProtectedRoute><BusinessChat /></BusinessProtectedRoute>} />
        <Route path="/business/profile" element={<BusinessProtectedRoute><BusinessProfile /></BusinessProtectedRoute>} />
        <Route path="/business/upload" element={<BusinessProtectedRoute><BusinessUpload /></BusinessProtectedRoute>} />
        <Route path="/business/report" element={<BusinessProtectedRoute><BusinessReport /></BusinessProtectedRoute>} />
        <Route path="/business/manage-applicants/:id" element={<BusinessProtectedRoute><ManageApplicants /></BusinessProtectedRoute>} />
        <Route path="/business/manage-jobs" element={<BusinessProtectedRoute><ManageJobs /></BusinessProtectedRoute>} />
        <Route path="/business/analytics" element={<BusinessProtectedRoute><BusinessAnalytics /></BusinessProtectedRoute>} />
        <Route path="/business/testing-grounds" element={<BusinessProtectedRoute><TestingGrounds /></BusinessProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
