import React, { useState, useEffect, useRef } from "react";
import BusinessNavbar from "../BusinessHome/BusinessNavbar.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

const conversations = [
  { id: 1, name: "Job Seeker A" },
  // { id: 2, name: "Job Seeker B" },
  // { id: 3, name: "Job Seeker C" },
];

export default function BusinessChat() {
  const [selectedConvId, setSelectedConvId] = useState(conversations[0].id);
  const [messages, setMessages] = useState({
    1: [
      { sender: "them", text: "Hi, I am interested in the job you posted." },
      { sender: "me", text: "Great! Let's schedule an interview." },
    ],
    2: [{ sender: "them", text: "Can you tell me more about the benefits?" }],
    3: [],
  });
  const [input, setInput] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );
  const messagesEndRef = useRef(null);

  // Dark mode observer
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Scroll to bottom when messages change
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, selectedConvId]);

  function sendMessage(e) {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => ({
      ...prev,
      [selectedConvId]: [...(prev[selectedConvId] || []), { sender: "me", text: input }],
    }));
    setInput("");
  }

  return (
    <>
      <BusinessNavbar />
      <main className={`container-fluid py-4 ${isDarkMode ? "dark-mode" : ""}`} style={{ 
        backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa',
        minHeight: '100vh'
      }}>
        <div className="container" style={{ maxWidth: '1400px' }}>
          {/* Header */}
          <div className="text-center mb-4">
            <div className="card shadow-lg mx-auto p-3 bg-body rounded" style={{ maxWidth: 600 }}>
              <h1 className="h3 fw-bold mb-2 text-primary">
                <i className="bi bi-chat-dots-fill me-2"></i>Business Chat
              </h1>
              <p className="text-secondary mb-0">Connect with potential candidates</p>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="row g-3" style={{ height: 'calc(100vh - 250px)', minHeight: '500px' }}>
            {/* Conversations Sidebar */}
            <div className="col-12 col-md-4 col-lg-3">
              <div className="card shadow-lg border-0 bg-body rounded h-100">
                <div className="card-header border-bottom">
                  <h5 className="fw-bold mb-0 text-primary">
                    <i className="bi bi-people-fill me-2"></i>Conversations
                  </h5>
                </div>
                <div className="card-body p-0">
                  <div className="list-group list-group-flush">
                    {conversations.map(({ id, name }) => (
                      <button
                        key={id}
                        className={`list-group-item list-group-item-action border-0 ${
                          id === selectedConvId ? 'active' : ''
                        }`}
                        onClick={() => setSelectedConvId(id)}
                        style={{
                          backgroundColor: id === selectedConvId ? '#0d6efd' : 'transparent',
                          color: id === selectedConvId ? 'white' : (isDarkMode ? '#ffffff' : '#333333')
                        }}
                      >
                        <div className="d-flex align-items-center">
                          <i className="bi bi-person-circle fs-4 me-3"></i>
                          <div>
                            <div className="fw-semibold">{name}</div>
                            <small className={id === selectedConvId ? 'text-light' : 'text-muted'}>
                              {messages[id] && messages[id].length > 0 ? 'Active' : 'No messages'}
                            </small>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Window */}
            <div className="col-12 col-md-8 col-lg-9">
              <div className="card shadow-lg border-0 bg-body rounded h-100 d-flex flex-column">
                {/* Chat Header */}
                <div className="card-header border-bottom">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-person-circle fs-3 me-3 text-primary"></i>
                    <div>
                      <h5 className="fw-bold mb-0">
                        {conversations.find((c) => c.id === selectedConvId)?.name}
                      </h5>
                      <small className="text-muted">
                        <i className="bi bi-circle-fill text-success me-1" style={{ fontSize: '0.5rem' }}></i>
                        Online
                      </small>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="card-body flex-grow-1 d-flex flex-column p-0">
                  <div className="flex-grow-1 p-3" style={{ 
                    overflowY: 'auto',
                    maxHeight: 'calc(100vh - 400px)'
                  }}>
                    {(messages[selectedConvId] || []).length === 0 ? (
                      <div className="text-center text-muted py-5">
                        <i className="bi bi-chat-text fs-1 mb-3 d-block"></i>
                        <p>No messages yet. Start the conversation!</p>
                      </div>
                    ) : (
                      (messages[selectedConvId] || []).map((msg, i) => (
                        <div
                          key={i}
                          className={`d-flex mb-3 ${msg.sender === "me" ? "justify-content-end" : "justify-content-start"}`}
                        >
                          <div
                            className={`px-3 py-2 rounded-3 shadow-sm ${
                              msg.sender === "me"
                                ? "bg-primary text-white"
                                : isDarkMode ? "bg-secondary text-white" : "bg-light text-dark"
                            }`}
                            style={{ maxWidth: '70%' }}
                          >
                            <div className="fw-medium">{msg.text}</div>
                            <small className={msg.sender === "me" ? "text-light" : "text-muted"}>
                              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </small>
                          </div>
                        </div>
                      ))
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="border-top p-3">
                    <form onSubmit={sendMessage}>
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          placeholder="Type your message..."
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          style={{ borderRadius: '25px 0 0 25px' }}
                        />
                        <button 
                          type="submit" 
                          className="btn btn-warning px-4 fw-bold shadow-sm"
                          style={{ borderRadius: '0 25px 25px 0' }}
                          disabled={!input.trim()}
                        >
                          <i className="bi bi-send-fill me-1"></i>Send
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
