import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navb from "./HomeNav";
import "../../styles/notifications.css";
import 'bootstrap/dist/css/bootstrap.min.css';

const notificationsData = [
  { 
    id: 1, 
    title: "Job application accepted", 
    message: "Congratulations! Your application for Software Engineer at TechCorp has been accepted.",
    date: "2025-06-07", 
    time: "10:30 AM",
    read: false,
    type: "success"
  },
  { 
    id: 2, 
    title: "New course uploaded in your field", 
    message: "A new React.js advanced course has been uploaded. Check it out!",
    date: "2025-06-05", 
    time: "2:15 PM",
    read: true,
    type: "info"
  },
  { 
    id: 3, 
    title: "Business XYZ started following you", 
    message: "Creative Design Studio is now following your profile.",
    date: "2025-06-04", 
    time: "9:45 AM",
    read: false,
    type: "follow"
  },
  { 
    id: 4, 
    title: "New job matches your profile", 
    message: "5 new job opportunities match your skills and experience.",
    date: "2025-06-03", 
    time: "4:20 PM",
    read: true,
    type: "job"
  },
];

function Notifications() {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:9000";
  const userId = JSON.parse(localStorage.getItem("id") || "null");
  const [notifications, setNotifications] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(
    typeof window !== "undefined" && document.body.classList.contains("dark-mode")
  );

  useEffect(() => {
    if (!userId) return;
    fetch(`${API_URL}/notifications/${userId}`).then((response) => response.json()).then(setNotifications).catch(() => setNotifications([]));
  }, [userId]);

  // Dark mode observer
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const markAsRead = async (id) => {
    await fetch(`${API_URL}/notifications/${id}/read`, { method: "PATCH" });
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = async () => {
    await fetch(`${API_URL}/notifications/${userId}/read-all`, { method: "PATCH" });
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'success': return 'bi-check-circle-fill text-success';
      case 'info': return 'bi-info-circle-fill text-info';
      case 'follow': return 'bi-person-plus-fill text-primary';
      case 'job': return 'bi-briefcase-fill text-warning';
      default: return 'bi-bell-fill text-secondary';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <Navb />
      <main className={`container py-5 ${isDarkMode ? "dark-mode" : ""}`}>
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="d-flex justify-content-between align-items-center mb-5"
        >
          <div>
            <h1 className="display-5 fw-bold text-primary mb-2">Notifications</h1>
            <p className="text-secondary mb-0">
              {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={markAllAsRead}
              className="btn btn-outline-primary fw-semibold"
            >
              <i className="bi bi-check2-all me-2"></i>
              Mark All Read
            </motion.button>
          )}
        </motion.header>

        <div className="row">
          <div className="col-lg-10 mx-auto">
            {notifications.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="card shadow-lg bg-body rounded text-center"
              >
                <div className="card-body p-5">
                  <i className="bi bi-bell text-muted mb-3" style={{ fontSize: '3rem' }}></i>
                  <h4 className="text-muted">No notifications yet</h4>
                  <p className="text-secondary">When you have new notifications, they'll appear here.</p>
                </div>
              </motion.div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {notifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className={`card shadow-sm bg-body rounded border-start border-4 ${
                      !notification.read ? 'border-primary bg-light' : 'border-secondary'
                    }`}
                    onClick={() => !notification.read && markAsRead(notification.id)}
                    style={{ cursor: !notification.read ? 'pointer' : 'default' }}
                  >
                    <div className="card-body p-4">
                      <div className="d-flex align-items-start">
                        <div className="flex-shrink-0 me-3">
                          <i className={`bi ${getNotificationIcon(notification.type)} fs-4`}></i>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h5 className={`fw-bold mb-1 ${!notification.read ? 'text-primary' : 'text-dark'}`}>
                              {notification.title}
                              {!notification.read && (
                                <span className="badge bg-primary ms-2">New</span>
                              )}
                            </h5>
                            <small className="text-muted">
                              <i className="bi bi-calendar3 me-1"></i>
                              {notification.date}
                            </small>
                          </div>
                          <p className="text-secondary mb-2">{notification.message}</p>
                          <small className="text-muted">
                            <i className="bi bi-clock me-1"></i>
                            {notification.time}
                          </small>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default Notifications;
