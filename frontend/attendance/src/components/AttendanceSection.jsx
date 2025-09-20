import React, { useMemo } from 'react';
import { Download, Users } from 'lucide-react';

const AttendanceSection = ({ attendanceManager, searchQuery }) => {
  const { 
    volunteers, 
    events, 
    currentEventId, 
    setCurrentEventId,
    markAttendance,
    markAllPresent,
    exportAttendanceCSV,
    updateAttendanceNotes,
    getAttendanceStats,
    currentEventAttendance,
    searchVolunteers
  } = attendanceManager;

  const filteredVolunteers = useMemo(() => {
    return searchVolunteers(searchQuery);
  }, [searchVolunteers, searchQuery]);

  const stats = getAttendanceStats();

  const handleAttendanceAction = (volunteerId, status) => {
    markAttendance(volunteerId, status);
  };

  const handleEditNotes = (volunteerId) => {
    const volunteer = volunteers.find(v => v.id === volunteerId);
    const currentNotes = currentEventAttendance[volunteerId]?.notes || '';
    
    const newNotes = prompt(`Edit notes for ${volunteer?.name}:`, currentNotes);
    if (newNotes !== null) {
      updateAttendanceNotes(volunteerId, newNotes);
    }
  };

  const handleMarkAllPresent = () => {
    if (window.confirm('Mark all volunteers as present for this event?')) {
      markAllPresent();
    }
  };

  const capitalizeFirst = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  return (
    <div className="content-section">
      <div className="section-header">
        <h1>Volunteer Attendance</h1>
        <p className="section-description">Manage volunteer attendance for waste collection events</p>
      </div>

      <div className="event-selector">
        <label htmlFor="eventSelect">Current Event:</label>
        <select 
          id="eventSelect"
          value={currentEventId}
          onChange={(e) => setCurrentEventId(e.target.value)}
        >
          {events.map(event => (
            <option key={event.id} value={event.id}>
              {event.title} - {event.date}
            </option>
          ))}
        </select>
        <button className="btn btn-primary" onClick={handleMarkAllPresent}>
          <Users size={16} />
          Mark All Present
        </button>
        <button className="btn btn-secondary" onClick={exportAttendanceCSV}>
          <Download size={16} />
          Export Report
        </button>
      </div>

      <div className="attendance-table-container">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Volunteer</th>
              <th>Contact</th>
              <th>Role</th>
              <th>Arrival Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredVolunteers.map(volunteer => {
              const attendance = currentEventAttendance[volunteer.id] || { 
                status: 'pending', 
                arrivalTime: null, 
                notes: '' 
              };
              
              return (
                <tr key={volunteer.id}>
                  <td>
                    <div>
                      <strong>{volunteer.name}</strong>
                      <br />
                      <small style={{color: '#6c757d'}}>ID: {volunteer.id}</small>
                    </div>
                  </td>
                  <td>
                    <div>{volunteer.email}</div>
                    <small style={{color: '#6c757d'}}>{volunteer.phone}</small>
                  </td>
                  <td>
                    <span className="badge bg-secondary">{volunteer.role}</span>
                  </td>
                  <td>
                    {attendance.arrivalTime || <span style={{color: '#6c757d'}}>Not recorded</span>}
                  </td>
                  <td>
                    <span className={`status-${attendance.status}`}>
                      {capitalizeFirst(attendance.status)}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="action-btn present" 
                      onClick={() => handleAttendanceAction(volunteer.id, 'present')}
                    >
                      Present
                    </button>
                    <button 
                      className="action-btn absent" 
                      onClick={() => handleAttendanceAction(volunteer.id, 'absent')}
                    >
                      Absent
                    </button>
                    <button 
                      className="action-btn edit" 
                      onClick={() => handleEditNotes(volunteer.id)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="attendance-stats">
        <div className="stat-card">
          <h3>{stats.totalVolunteers}</h3>
          <p>Total Volunteers</p>
        </div>
        <div className="stat-card present">
          <h3>{stats.presentCount}</h3>
          <p>Present</p>
        </div>
        <div className="stat-card absent">
          <h3>{stats.absentCount}</h3>
          <p>Absent</p>
        </div>
        <div className="stat-card late">
          <h3>{stats.lateCount}</h3>
          <p>Late Arrival</p>
        </div>
      </div>
    </div>
  );
};

export default AttendanceSection;
