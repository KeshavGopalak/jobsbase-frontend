import React, { useState, useEffect, useRef } from "react";
import "../../styles/testinggrounds.css";

function TestingGrounds() {
  const [showActionSheet, setShowActionSheet] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [bubbles, setBubbles] = useState(
    [...Array(7)].map((_, i) => ({
      id: i,
      x: 100 + Math.random() * 600,
      y: 100 + Math.random() * 300,
      size: 60 + Math.random() * 60,
      color: `hsla(${Math.random() * 360}, 80%, 70%, 0.35)`,
    }))
  );

  const draggingBubble = useRef(null);

  const handleMouseDown = (e, id) => {
    draggingBubble.current = {
      id,
      offsetX: e.nativeEvent.offsetX,
      offsetY: e.nativeEvent.offsetY,
    };
  };

  const handleMouseMove = (e) => {
    if (draggingBubble.current) {
      const { id, offsetX, offsetY } = draggingBubble.current;
      setBubbles((prev) =>
        prev.map((b) =>
          b.id === id
            ? { ...b, x: e.clientX - offsetX, y: e.clientY - offsetY }
            : b
        )
      );
    }
  };

  const handleMouseUp = () => {
    draggingBubble.current = null;
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div className="tg-container">
      <h1 className="tg-title">iOS-Style Testing Grounds</h1>
      <p className="tg-subtitle">
        Interactive frosted panels & liquid glass bubbles
      </p>

      {/* Frosted Cards */}
      <div className="tg-card">
        <h3 className="card-title">Frosted Glass Panel</h3>
        <p>
          iOS-inspired frosted panels with depth, shadow, blur, and subtle glow.
        </p>
      </div>

      <div className="tg-card">
        <h3 className="card-title">Settings Switch</h3>
        <div className="tg-switch-row">
          <span>Airplane Mode</span>
          <label className="tg-switch">
            <input type="checkbox" defaultChecked />
            <span className="tg-slider"></span>
          </label>
        </div>
        <div className="tg-switch-row">
          <span>Wi-Fi</span>
          <label className="tg-switch">
            <input type="checkbox" />
            <span className="tg-slider"></span>
          </label>
        </div>
      </div>

      <div className="tg-card">
        <h3 className="card-title">Slider Control</h3>
        <input
          type="range"
          min="0"
          max="100"
          defaultValue="50"
          className="tg-ios-slider"
        />
      </div>

      {/* iOS Control Center Modules */}
      <div className="tg-card control-center">
        <div className="control-module" onClick={() => setShowNotification(true)}>
          <i className="module-icon">🔔</i>
          <span>Notifications</span>
        </div>
        <div className="control-module">
          <i className="module-icon">🌙</i>
          <span>Focus</span>
        </div>
        <div className="control-module">
          <i className="module-icon">📱</i>
          <span>Screen Mirroring</span>
        </div>
      </div>

      {/* 3D Touch Demo */}
      <div 
        className={`tg-card force-touch ${isPressed ? 'pressed' : ''}`}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
      >
        <h3 className="card-title">3D Touch Demo</h3>
        <p>Press and hold to activate</p>
      </div>

      {/* iOS Action Sheet */}
      {showActionSheet && (
        <div className="action-sheet-backdrop" onClick={() => setShowActionSheet(false)}>
          <div className="action-sheet" onClick={e => e.stopPropagation()}>
            <div className="action-sheet-handle"></div>
            <div className="action-sheet-button">Share</div>
            <div className="action-sheet-button">Add to Reading List</div>
            <div className="action-sheet-button">Copy Link</div>
            <div className="action-sheet-button danger">Cancel</div>
          </div>
        </div>
      )}

      {/* iOS Notification */}
      {showNotification && (
        <div 
          className="ios-notification"
          onClick={() => setShowNotification(false)}
        >
          <div className="notification-app">Messages</div>
          <div className="notification-content">
            <strong>John Appleseed</strong>
            <p>Hey! Check out this new iOS interface 👋</p>
          </div>
        </div>
      )}

      {/* Draggable Bubbles */}
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="bubble-ios"
          style={{
            width: b.size,
            height: b.size,
            background: b.color,
            transform: `translate(${b.x}px, ${b.y}px)`,
          }}
          onMouseDown={(e) => handleMouseDown(e, b.id)}
        ></div>
      ))}
    </div>
  );
}

export default TestingGrounds;
