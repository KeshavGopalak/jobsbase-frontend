import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navb from "./HomeNav";
import "../../styles/Chat.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { apiFetch } from "../../api.js";

const Chat = () => {
  const [businesses, setBusinesses] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [currentBusiness, setCurrentBusiness] = useState("");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [newMessageId, setNewMessageId] = useState(null);
  const [status, setStatus] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );

  // Dark mode observer
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const userId = JSON.parse(localStorage.getItem("id") || "null");

  useEffect(() => {
    if (!userId) return;
    Promise.all([
      fetch(`${import.meta.env.VITE_API_URL || "http://localhost:9000"}/businesses`).then((response) => response.json()),
      apiFetch(`/getcontacts/${userId}`).then((response) => response.json())
    ]).then(([businessData, contactData]) => {
      setBusinesses(Array.isArray(businessData) ? businessData : []);
      setContacts(contactData.contacts || []);
      if (!currentBusiness) setCurrentBusiness(contactData.contacts?.[0]?.contactId || businessData[0]?._id || "");
    }).catch(() => { setBusinesses([]); setContacts([]); setStatus("Could not load businesses or conversations."); });
  }, [userId]);

  useEffect(() => {
    if (!userId || !currentBusiness) return;
    const loadThread = () => apiFetch(`/thread?u1=${userId}&u2=${currentBusiness}`).then((response) => response.json()).then((data) => setMessages(data.chat?.chats || [])).catch(() => { setMessages([]); setStatus("Could not load this conversation."); });
    loadThread();
    const poll = window.setInterval(loadThread, 2500);
    return () => window.clearInterval(poll);
  }, [userId, currentBusiness]);

  const handleBusinessChange = (e) => { setCurrentBusiness(e.target.value); setInput(""); };

  const handleSend = () => {
    if (!input.trim()) return;
    if (!currentBusiness || !userId) return;
    setStatus("");
    apiFetch("/find-create-contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ u1: userId, u2: currentBusiness, user1_type: "individual", user2_type: "business", message: input.trim(), sender: userId, receiver: currentBusiness }) }).then((response) => response.json()).then((data) => { if (data.error) throw new Error(data.error); setMessages(data.chat?.chats || []); setInput(""); }).catch((error) => setStatus(error.message || "Message could not be sent."));
  };

  useEffect(() => {
    if (newMessageId === null) return;
    const timer = setTimeout(() => {
      setNewMessageId(null);
    }, 300);
    return () => clearTimeout(timer);
  }, [newMessageId]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <>
      <Navb />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-4"
        >
          <h1 className="display-5 fw-bold text-primary mb-3">Chat with Businesses</h1>
          <p className="lead text-secondary">Connect directly with potential employers</p>
        </motion.header>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {status && <div className="alert alert-danger" role="alert">{status}</div>}
            {/* Business Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card shadow-lg mb-4 bg-body rounded"
            >
              <div className="card-body p-3">
                <div className="row align-items-center">
                  <div className="col-sm-3">
                    <label htmlFor="business-select" className="form-label fw-semibold mb-sm-0">
                      Chat with:
                    </label>
                  </div>
                  <div className="col-sm-9">
                    <select
                      id="business-select"
                      className="form-select form-select-lg"
                      value={currentBusiness}
                      onChange={handleBusinessChange}
                    >
                      {businesses.map((business) => (
                        <option key={business._id} value={business._id}>
                          {business.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Chat Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="card shadow-lg bg-body rounded"
              style={{ height: '500px' }}
            >
              {/* Chat Header */}
              <div className="card-header bg-primary text-white p-3">
                <div className="d-flex align-items-center">
                  <div className="bg-success rounded-circle me-3" style={{width: '12px', height: '12px'}}></div>
                  <h3 className="h6 fw-bold mb-0">{currentBusiness || "Select a business"}</h3>
                  <small className="ms-auto opacity-75">Online</small>
                </div>
              </div>

              {/* Messages Area */}
              <div className="card-body p-0" style={{ height: '380px', overflowY: 'auto' }}>
                <div className="p-3">
                  {messages.map(({ id, source, message, timestamps }) => (
                    <motion.div
                      key={id}
                      initial={id === newMessageId ? { opacity: 0, y: 20 } : false}
                      animate={id === newMessageId ? { opacity: 1, y: 0 } : false}
                      transition={{ duration: 0.3 }}
                      className={`d-flex mb-3 ${String(source) === String(userId) ? 'justify-content-end' : 'justify-content-start'}`}
                    >
                      <div className={`d-flex flex-column ${String(source) === String(userId) ? 'align-items-end' : 'align-items-start'}`}>
                        <div
                          className={`message-bubble rounded-3 px-3 py-2 shadow-sm ${
                            String(source) === String(userId) 
                              ? 'bg-primary text-white' 
                              : 'bg-light text-dark border'
                          }`}
                          style={{ maxWidth: '75%' }}
                        >
                          <p className="mb-0">{message}</p>
                        </div>
                        <small className="text-muted mt-1">{new Date(timestamps).toLocaleTimeString()}</small>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Input Area */}
              <div className="card-footer p-3 bg-light">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder={`Message ${currentBusiness}...`}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />
                  <button
                    className="btn btn-primary btn-lg px-4"
                    onClick={handleSend}
                    disabled={!input.trim()}
                  >
                    <i className="bi bi-send-fill"></i>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Chat;
