import React, { useState, useCallback } from 'react';

// --- Sample Data ---
const sampleVolunteers = [
  { id: 'v1', name: 'Alice Smith', email: 'alice@example.com', role: 'Coordinator', joinDate: '2024-06-01', status: 'Active' },
  { id: 'v2', name: 'Bob Johnson', email: 'bob@example.com', role: 'Volunteer', joinDate: '2024-06-02', status: 'Active' }
];
const sampleEvents = [
  { id: 'event1', title: 'Beach Cleanup', date: '2024-06-10', status: 'Scheduled' },
  { id: 'event2', title: 'Park Restoration', date: '2024-06-15', status: 'Scheduled' }
];
const sampleAttendance = {
  event1: {
    v1: { status: 'present', arrivalTime: '09:00', notes: '' },
    v2: { status: 'absent', arrivalTime: '', notes: '' }
  },
  event2: {
    v1: { status: 'present', arrivalTime: '10:00', notes: '' },
    v2: { status: 'present', arrivalTime: '10:05', notes: '' }
  }
};

// --- Hook ---
const useAttendanceManager = () => {
  const [volunteers, setVolunteers] = useState(sampleVolunteers);
  const [events, setEvents] = useState(sampleEvents);
  const [attendance, setAttendance] = useState(sampleAttendance);
  const [currentEventId, setCurrentEventId] = useState('event1');
  const [notifications, setNotifications] = useState([]);

  const showNotification = useCallback((message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  }, []);

  const markAttendance = useCallback((volunteerId, status) => {
    const currentTime = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
    setAttendance(prev => ({
      ...prev,
      [currentEventId]: {
        ...prev[currentEventId],
        [volunteerId]: {
          status,
          arrivalTime: status === 'present' || status === 'late' ? currentTime : null,
          notes: prev[currentEventId]?.[volunteerId]?.notes || ''
        }
      }
    }));
    const volunteer = volunteers.find(v => v.id === volunteerId);
    showNotification(`Attendance marked as ${status} for ${volunteer?.name}`, 'success');
  }, [currentEventId, volunteers, showNotification]);

  const markAllPresent = useCallback(() => {
    const currentTime = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
    const updatedAttendance = {};
    volunteers.forEach(volunteer => {
      updatedAttendance[volunteer.id] = {
        status: 'present',
        arrivalTime: currentTime,
        notes: 'Bulk marked present'
      };
    });
    setAttendance(prev => ({
      ...prev,
      [currentEventId]: {
        ...prev[currentEventId],
        ...updatedAttendance
      }
    }));
    showNotification('All volunteers marked as present', 'success');
  }, [currentEventId, volunteers, showNotification]);

  const getAttendanceStats = useCallback(() => {
    const eventAttendance = attendance[currentEventId] || {};
    let totalVolunteers = volunteers.length;
    let presentCount = 0;
    let absentCount = 0;
    let lateCount = 0;
    Object.values(eventAttendance).forEach(record => {
      switch (record.status) {
        case 'present': presentCount++; break;
        case 'absent': absentCount++; break;
        case 'late': lateCount++; break;
        default: break;
      }
    });
    return { totalVolunteers, presentCount, absentCount, lateCount };
  }, [attendance, currentEventId, volunteers.length]);

  const exportAttendanceCSV = useCallback(() => {
    const event = events.find(e => e.id === currentEventId);
    const eventAttendance = attendance[currentEventId] || {};
    let csvContent = 'Volunteer ID,Name,Email,Role,Status,Arrival Time,Notes\n';
    volunteers.forEach(volunteer => {
      const attendanceRecord = eventAttendance[volunteer.id] || { status: 'pending', arrivalTime: '', notes: '' };
      csvContent += `${volunteer.id},${volunteer.name},${volunteer.email},${volunteer.role},${attendanceRecord.status},${attendanceRecord.arrivalTime || ''},${attendanceRecord.notes}\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `attendance_${event ? event.title.replace(/\s+/g, '_') : currentEventId}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showNotification('Attendance report exported successfully', 'success');
  }, [events, currentEventId, attendance, volunteers, showNotification]);

  return {
    volunteers,
    events,
    attendance,
    currentEventId,
    notifications,
    setCurrentEventId,
    markAttendance,
    markAllPresent,
    exportAttendanceCSV,
    getAttendanceStats,
    currentEvent: events.find(e => e.id === currentEventId),
    currentEventAttendance: attendance[currentEventId] || {}
  };
};

// --- CSS ---
const styles = `
.attendance-manager-container {
  font-family: Arial, sans-serif;
  max-width: 700px;
  margin: 40px auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px #0002;
  padding: 32px;
}
.attendance-manager-header {
  font-size: 2em;
  margin-bottom: 16px;
  color: #2c3e50;
}
.attendance-manager-section {
  margin-bottom: 24px;
}
.attendance-manager-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 16px;
}
.attendance-manager-table th, .attendance-manager-table td {
  border: 1px solid #eee;
  padding: 8px 12px;
  text-align: left;
}
.attendance-manager-table th {
  background: #f7f7f7;
}
.attendance-manager-btn {
  background: #3498db;
  color: #fff;
  border: none;
  padding: 8px 16px;
  margin-right: 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1em;
}
.attendance-manager-btn:active {
  background: #2980b9;
}
.attendance-manager-notification {
  margin-top: 16px;
  padding: 8px 12px;
  border-radius: 4px;
  background: #eafaf1;
  color: #27ae60;
  font-weight: bold;
}
`;

// --- Component ---
const AttendanceManager = () => {
  const manager = useAttendanceManager();

  // Inject CSS once
  React.useEffect(() => {
    if (!document.getElementById('attendance-manager-css')) {
      const style = document.createElement('style');
      style.id = 'attendance-manager-css';
      style.innerHTML = styles;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div className="attendance-manager-container">
      <div className="attendance-manager-header">Attendance Manager</div>
      <div className="attendance-manager-section">
        <strong>Current Event:</strong>
        <select
          value={manager.currentEventId}
          onChange={e => manager.setCurrentEventId(e.target.value)}
          style={{ marginLeft: 8, padding: '4px 8px' }}
        >
          {manager.events.map(ev => (
            <option key={ev.id} value={ev.id}>{ev.title} ({ev.date})</option>
          ))}
        </select>
      </div>
      <div className="attendance-manager-section">
        <strong>Volunteers:</strong>
        <table className="attendance-manager-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
              <th>Attendance</th>
            </tr>
          </thead>
          <tbody>
            {manager.volunteers.map(v => {
              const att = manager.currentEventAttendance[v.id] || {};
              return (
                <tr key={v.id}>
                  <td>{v.name}</td>
                  <td>{v.role}</td>
                  <td>{v.status}</td>
                  <td>
                    <select
                      value={att.status || 'pending'}
                      onChange={e => manager.markAttendance(v.id, e.target.value)}
                    >
                      <option value="present">Present</option>
                      <option value="absent">Absent</option>
                      <option value="late">Late</option>
                      <option value="pending">Pending</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <button className="attendance-manager-btn" onClick={manager.markAllPresent}>Mark All Present</button>
        <button className="attendance-manager-btn" onClick={manager.exportAttendanceCSV}>Export CSV</button>
      </div>
      <div className="attendance-manager-section">
        <strong>Attendance Stats:</strong>
        <pre style={{ background: '#f7f7f7', padding: 12, borderRadius: 4 }}>
          {JSON.stringify(manager.getAttendanceStats(), null, 2)}
        </pre>
      </div>
      {manager.notifications.map(n => (
        <div key={n.id} className="attendance-manager-notification">{n.message}</div>
      ))}
    </div>
  );
};

export default AttendanceManager;