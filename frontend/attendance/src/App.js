import React, { useState } from 'react';
import './App.css';
import { useAttendanceManager } from './hooks/useAttendanceManager';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import AttendanceSection from './components/AttendanceSection';
import VolunteersSection from './components/VolunteersSection';
import EventsSection from './components/EventsSection';
import ReportsSection from './components/ReportsSection';
import AddVolunteerModal from './components/AddVolunteerModal';
import AddEventModal from './components/AddEventModal';
import NotificationContainer from './components/NotificationContainer';

function App() {
  const attendanceManager = useAttendanceManager();
  const [activeSection, setActiveSection] = useState('attendance');
  const [showAddVolunteerModal, setShowAddVolunteerModal] = useState(false);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'attendance':
        return (
          <AttendanceSection 
            attendanceManager={attendanceManager}
            searchQuery={searchQuery}
          />
        );
      case 'volunteers':
        return (
          <VolunteersSection 
            attendanceManager={attendanceManager}
            searchQuery={searchQuery}
            onAddVolunteer={() => setShowAddVolunteerModal(true)}
          />
        );
      case 'events':
        return (
          <EventsSection 
            attendanceManager={attendanceManager}
            onAddEvent={() => setShowAddEventModal(true)}
            onSelectEvent={setActiveSection}
          />
        );
      case 'reports':
        return (
          <ReportsSection 
            attendanceManager={attendanceManager}
          />
        );
      default:
        return (
          <AttendanceSection 
            attendanceManager={attendanceManager}
            searchQuery={searchQuery}
          />
        );
    }
  };

  return (
    <div className="container">
      <Sidebar 
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      
      <div className="main-content">
        <TopBar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        {renderActiveSection()}
      </div>

      {/* Modals */}
      {showAddVolunteerModal && (
        <AddVolunteerModal 
          onClose={() => setShowAddVolunteerModal(false)}
          onAddVolunteer={attendanceManager.addVolunteer}
        />
      )}

      {showAddEventModal && (
        <AddEventModal 
          onClose={() => setShowAddEventModal(false)}
          onAddEvent={attendanceManager.addEvent}
        />
      )}

      {/* Notifications */}
      <NotificationContainer notifications={attendanceManager.notifications} />
    </div>
  );
}

export default App;
