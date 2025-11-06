import React, { useState } from 'react';

function Notification() {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message) => {
    const newNotification = { id: Date.now(), message };
    setNotifications([newNotification, ...notifications]);

    // Auto-remove after 3 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== newNotification.id));
    }, 3000);
  };

  return (
    <div style={{ position: 'fixed', top: 10, right: 10, zIndex: 1000 }}>
      <button onClick={() => addNotification('You have a new notification!')}>
        Trigger Notification
      </button>

      {notifications.map((n) => (
        <div key={n.id} style={{ 
          backgroundColor: '#4caf50', 
          color: 'white', 
          padding: '10px', 
          margin: '5px', 
          borderRadius: '5px' 
        }}>
          {n.message}
        </div>
      ))}
    </div>
  );
}

export default Notification;
