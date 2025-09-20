import React from 'react';

const NotificationContainer = ({ notifications }) => {
  return (
    <>
      {notifications.map(notification => (
        <div 
          key={notification.id} 
          className={`notification ${notification.type}`}
        >
          {notification.message}
        </div>
      ))}
    </>
  );
};

export default NotificationContainer;
