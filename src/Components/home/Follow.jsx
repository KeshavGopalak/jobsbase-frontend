import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../../styles/Follow.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navb from "./HomeNav";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:9000";

const sampleBusinesses = [
  { 
    id: 1, 
    name: "TechCorp", 
    description: "Innovative tech solutions for modern businesses",
    followers: 1250,
    industry: "Technology",
    image: "https://i.imgur.com/placeholder-business1.png"
  },
  { 
    id: 2, 
    name: "Designify", 
    description: "Creative design agency specializing in digital experiences",
    followers: 890,
    industry: "Design",
    image: "https://i.imgur.com/placeholder-business2.png"
  },
  { 
    id: 3, 
    name: "DataStream", 
    description: "Advanced data analytics and machine learning solutions",
    followers: 2100,
    industry: "Analytics",
    image: "https://i.imgur.com/placeholder-business3.png"
  },
];

const sampleIndividuals = [
  { 
    id: 1, 
    name: "Alice Johnson", 
    profession: "UX Designer",
    company: "Google",
    followers: 445,
    image: "https://i.imgur.com/placeholder-person1.png"
  },
  { 
    id: 2, 
    name: "Bob Smith", 
    profession: "Full Stack Developer",
    company: "Microsoft",
    followers: 678,
    image: "https://i.imgur.com/placeholder-person2.png"
  },
  { 
    id: 3, 
    name: "Carol Davis", 
    profession: "Product Manager",
    company: "Apple",
    followers: 823,
    image: "https://i.imgur.com/placeholder-person3.png"
  },
];

function Follow() {
  const userId = JSON.parse(localStorage.getItem("id") || "null");
  const [businesses, setBusinesses] = useState([]);
  const [followedBusinesses, setFollowedBusinesses] = useState([]);
  const [followedIndividuals, setFollowedIndividuals] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );

  useEffect(() => {
    if (!userId) return;
    Promise.all([
      fetch(`${API_URL}/businesses`).then((response) => response.json()),
      fetch(`${API_URL}/following/${userId}`).then((response) => response.json())
    ]).then(([businessData, followingData]) => {
      setBusinesses(businessData);
      setFollowedBusinesses((followingData.following || []).map((item) => item.businessId?._id || item.businessId));
    }).catch(() => setBusinesses([]));
  }, [userId]);

  // Dark mode observer
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const toggleBusinessFollow = async (id) => {
    const response = await fetch(`${API_URL}/follow`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId, businessId: id }) });
    const data = await response.json();
    setFollowedBusinesses((prev) => data.following ? [...prev, id] : prev.filter((businessId) => businessId !== id));
  };

  const toggleIndividualFollow = (id) => {
    setFollowedIndividuals((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <>
      <Navb />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <h1 className="display-5 fw-bold text-primary mb-3">Follow & Connect</h1>
          <p className="lead text-secondary">Build your professional network</p>
        </motion.header>

        {/* Businesses Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-5"
        >
          <div className="d-flex align-items-center mb-4">
            <i className="bi bi-building text-primary fs-3 me-3"></i>
            <h2 className="h3 fw-bold text-primary mb-0">Businesses</h2>
          </div>
          
          <div className="row g-4">
            {businesses.map((business, index) => {
              const businessId = business._id;
              const isFollowed = followedBusinesses.includes(businessId);
              return (
                <motion.div
                  key={businessId}
                  className="col-md-6 col-lg-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="card shadow-lg h-100 bg-body rounded">
                    <div className="card-body p-4 text-center">
                      <div className="mb-3">
                        <div 
                          className="rounded-circle bg-primary mx-auto d-flex align-items-center justify-content-center text-white fw-bold"
                          style={{ width: '80px', height: '80px', fontSize: '1.5rem' }}
                        >
                          {business.name.charAt(0)}
                        </div>
                      </div>
                      
                      <h3 className="h5 fw-bold text-primary mb-2">{business.name}</h3>
                      <p className="text-secondary mb-2">{business.description}</p>
                      
                      <div className="d-flex justify-content-center gap-3 mb-3 small text-muted">
                        <span>
                          <i className="bi bi-people-fill me-1"></i>
                          {business.followers || 0} followers
                        </span>
                        <span>
                          <i className="bi bi-tag-fill me-1"></i>
                          {business.industry || "Business"}
                        </span>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`btn fw-bold w-100 shadow-sm ${
                          isFollowed 
                            ? "btn-outline-primary" 
                            : "btn-primary"
                        }`}
                        onClick={() => toggleBusinessFollow(businessId)}
                      >
                        <i className={`bi ${isFollowed ? 'bi-check-circle-fill' : 'bi-plus-circle-fill'} me-2`}></i>
                        {isFollowed ? "Following" : "Follow"}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Individuals Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="d-flex align-items-center mb-4">
            <i className="bi bi-people text-info fs-3 me-3"></i>
            <h2 className="h3 fw-bold text-info mb-0">Professionals</h2>
          </div>
          
          <div className="row g-4">
            {sampleIndividuals.map((individual, index) => {
              const isFollowed = followedIndividuals.includes(individual.id);
              return (
                <motion.div
                  key={individual.id}
                  className="col-md-6 col-lg-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="card shadow-lg h-100 bg-body rounded">
                    <div className="card-body p-4 text-center">
                      <div className="mb-3">
                        <div 
                          className="rounded-circle bg-info mx-auto d-flex align-items-center justify-content-center text-white fw-bold"
                          style={{ width: '80px', height: '80px', fontSize: '1.2rem' }}
                        >
                          {individual.name.split(' ').map(n => n.charAt(0)).join('')}
                        </div>
                      </div>
                      
                      <h3 className="h5 fw-bold text-info mb-1">{individual.name}</h3>
                      <p className="text-secondary mb-1">{individual.profession}</p>
                      <p className="text-muted small mb-3">@{individual.company}</p>
                      
                      <div className="mb-3 small text-muted">
                        <i className="bi bi-people-fill me-1"></i>
                        {individual.followers.toLocaleString()} followers
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`btn fw-bold w-100 shadow-sm ${
                          isFollowed 
                            ? "btn-outline-info" 
                            : "btn-info"
                        }`}
                        onClick={() => toggleIndividualFollow(individual.id)}
                      >
                        <i className={`bi ${isFollowed ? 'bi-check-circle-fill' : 'bi-plus-circle-fill'} me-2`}></i>
                        {isFollowed ? "Following" : "Follow"}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Following Summary */}
        {(followedBusinesses.length > 0 || followedIndividuals.length > 0) && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5"
          >
            <div className="card shadow-lg bg-body rounded">
              <div className="card-body p-4">
                <h3 className="h5 fw-bold text-success mb-3">
                  <i className="bi bi-heart-fill me-2"></i>
                  Your Network
                </h3>
                <div className="row text-center">
                  <div className="col-6">
                    <div className="h4 fw-bold text-primary">{followedBusinesses.length}</div>
                    <div className="text-muted">Businesses Following</div>
                  </div>
                  <div className="col-6">
                    <div className="h4 fw-bold text-info">{followedIndividuals.length}</div>
                    <div className="text-muted">Professionals Following</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </main>
    </>
  );
}

export default Follow;
