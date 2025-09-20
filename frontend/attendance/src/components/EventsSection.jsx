import React from 'react';

const EventsSection = ({ attendanceManager, onAddEvent }) => {
  return (
    <div className="content-section">
      <div className="section-header">
        <h1>Waste Collection Events</h1>
        <p className="section-description">Schedule and manage waste collection events</p>
      </div>
      
      <div className="event-actions">
        <button className="btn btn-primary" onClick={onAddEvent}>
          + Schedule New Event
        </button>
      </div>
      
      <div className="events-list">
        <p>Events management interface would be implemented here</p>
      </div>
    </div>
  );
};

export default EventsSection;
