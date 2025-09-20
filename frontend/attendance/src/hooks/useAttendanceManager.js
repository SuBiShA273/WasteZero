import { useState, useCallback } from 'react';
import { sampleVolunteers, sampleEvents, sampleAttendance } from '../data/sampleData';

export const useAttendanceManager = () => {
  const [volunteers, setVolunteers] = useState(sampleVolunteers);
  const [events, setEvents] = useState(sampleEvents);
  const [attendance, setAttendance] = useState(sampleAttendance);
  const [currentEventId, setCurrentEventId] = useState('event1');
  const [notifications, setNotifications] = useState([]);

  // Notification management
  const showNotification = useCallback((message, type = 'info') => {
    const id = Date.now();
    const notification = { id, message, type };
    
    setNotifications(prev => [...prev, notification]);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  }, []);

  // Volunteer management
  const addVolunteer = useCallback((volunteerData) => {
    const newVolunteer = {
      id: 'v' + (volunteers.length + 1),
      ...volunteerData,
      joinDate: new Date().toISOString().split('T')[0],
      status: 'Active'
    };

    setVolunteers(prev => [...prev, newVolunteer]);
    showNotification('Volunteer added successfully', 'success');
    
    return newVolunteer;
  }, [volunteers.length, showNotification]);

  const updateVolunteer = useCallback((volunteerId, updates) => {
    setVolunteers(prev => 
      prev.map(v => v.id === volunteerId ? { ...v, ...updates } : v)
    );
    showNotification('Volunteer updated successfully', 'success');
  }, [showNotification]);

  const deleteVolunteer = useCallback((volunteerId) => {
    setVolunteers(prev => prev.filter(v => v.id !== volunteerId));
    showNotification('Volunteer deleted successfully', 'success');
  }, [showNotification]);

  // Event management
  const addEvent = useCallback((eventData) => {
    const newEvent = {
      id: 'event' + (events.length + 1),
      ...eventData,
      status: 'Scheduled'
    };

    setEvents(prev => [...prev, newEvent]);
    showNotification('Event scheduled successfully', 'success');
    
    return newEvent;
  }, [events.length, showNotification]);

  const updateEvent = useCallback((eventId, updates) => {
    setEvents(prev => 
      prev.map(e => e.id === eventId ? { ...e, ...updates } : e)
    );
    showNotification('Event updated successfully', 'success');
  }, [showNotification]);

  // Attendance management
  const markAttendance = useCallback((volunteerId, status) => {
    const currentTime = new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });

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
    showNotification(
      `Attendance marked as ${status} for ${volunteer?.name}`, 
      'success'
    );
  }, [currentEventId, volunteers, showNotification]);

  const markAllPresent = useCallback(() => {
    const currentTime = new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });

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

  const updateAttendanceNotes = useCallback((volunteerId, notes) => {
    setAttendance(prev => ({
      ...prev,
      [currentEventId]: {
        ...prev[currentEventId],
        [volunteerId]: {
          ...prev[currentEventId]?.[volunteerId],
          notes
        }
      }
    }));

    showNotification('Attendance notes updated', 'success');
  }, [currentEventId, showNotification]);

  // Statistics calculation
  const getAttendanceStats = useCallback(() => {
    const eventAttendance = attendance[currentEventId] || {};
    
    let totalVolunteers = volunteers.length;
    let presentCount = 0;
    let absentCount = 0;
    let lateCount = 0;

    Object.values(eventAttendance).forEach(record => {
      switch (record.status) {
        case 'present':
          presentCount++;
          break;
        case 'absent':
          absentCount++;
          break;
        case 'late':
          lateCount++;
          break;
        default:
          break;
      }
    });

    return {
      totalVolunteers,
      presentCount,
      absentCount,
      lateCount
    };
  }, [attendance, currentEventId, volunteers.length]);

  // Data export
  const exportAttendanceCSV = useCallback(() => {
    const event = events.find(e => e.id === currentEventId);
    const eventAttendance = attendance[currentEventId] || {};
    
    let csvContent = 'Volunteer ID,Name,Email,Role,Status,Arrival Time,Notes\n';
    
    volunteers.forEach(volunteer => {
      const attendanceRecord = eventAttendance[volunteer.id] || { 
        status: 'pending', 
        arrivalTime: '', 
        notes: '' 
      };
      csvContent += `${volunteer.id},${volunteer.name},${volunteer.email},${volunteer.role},${attendanceRecord.status},${attendanceRecord.arrivalTime || ''},${attendanceRecord.notes}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 
      `attendance_${event ? event.title.replace(/\s+/g, '_') : currentEventId}_${new Date().toISOString().split('T')[0]}.csv`
    );
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    showNotification('Attendance report exported successfully', 'success');
  }, [events, currentEventId, attendance, volunteers, showNotification]);

  // Report generation
  const generateReport = useCallback(() => {
    const totalEvents = events.length;
    let totalPresent = 0;
    let totalPossible = 0;
    const volunteerStats = {};

    Object.keys(attendance).forEach(eventId => {
      const eventAttendance = attendance[eventId];
      Object.keys(eventAttendance).forEach(volunteerId => {
        if (eventAttendance[volunteerId].status === 'present') {
          totalPresent++;
          volunteerStats[volunteerId] = (volunteerStats[volunteerId] || 0) + 1;
        }
        totalPossible++;
      });
    });

    const avgAttendance = totalPossible > 0 ? Math.round((totalPresent / totalPossible) * 100) : 0;
    
    let topVolunteer = 'N/A';
    let maxAttendance = 0;
    Object.keys(volunteerStats).forEach(volunteerId => {
      if (volunteerStats[volunteerId] > maxAttendance) {
        maxAttendance = volunteerStats[volunteerId];
        const volunteer = volunteers.find(v => v.id === volunteerId);
        topVolunteer = volunteer ? volunteer.name : 'Unknown';
      }
    });

    return {
      totalEvents,
      avgAttendance,
      topVolunteer,
      events: events.map(event => {
        const eventAttendance = attendance[event.id] || {};
        const presentCount = Object.values(eventAttendance).filter(a => a.status === 'present').length;
        const attendanceRate = volunteers.length > 0 ? Math.round((presentCount / volunteers.length) * 100) : 0;
        
        return {
          ...event,
          presentCount,
          attendanceRate
        };
      })
    };
  }, [events, attendance, volunteers]);

  // Search functionality
  const searchVolunteers = useCallback((query) => {
    if (!query.trim()) return volunteers;
    
    return volunteers.filter(volunteer => 
      volunteer.name.toLowerCase().includes(query.toLowerCase()) ||
      volunteer.email.toLowerCase().includes(query.toLowerCase()) ||
      volunteer.role.toLowerCase().includes(query.toLowerCase())
    );
  }, [volunteers]);

  return {
    // State
    volunteers,
    events,
    attendance,
    currentEventId,
    notifications,

    // Actions
    setCurrentEventId,
    addVolunteer,
    updateVolunteer,
    deleteVolunteer,
    addEvent,
    updateEvent,
    markAttendance,
    markAllPresent,
    updateAttendanceNotes,
    exportAttendanceCSV,
    showNotification,

    // Computed values
    getAttendanceStats,
    generateReport,
    searchVolunteers,
    
    // Current event data
    currentEvent: events.find(e => e.id === currentEventId),
    currentEventAttendance: attendance[currentEventId] || {}
  };
};
