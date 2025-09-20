import React from 'react';
import { ClipboardList, Users, Calendar, BarChart3, LogOut } from 'lucide-react';

const Sidebar = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { id: 'attendance', icon: ClipboardList, label: 'Attendance' },
    { id: 'volunteers', icon: Users, label: 'Volunteers' },
    { id: 'events', icon: Calendar, label: 'Events' },
    { id: 'reports', icon: BarChart3, label: 'Reports' }
  ];

  return (
    <div className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          ♻️
        </div>
        <h3>Waste<br />Collection</h3>
      </div>
      
      <nav className="nav-menu">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onSectionChange(item.id)}
            >
              <IconComponent className="nav-icon" size={18} />
              {item.label}
            </div>
          );
        })}
      </nav>
      
      <div className="logout-btn">
        <LogOut className="nav-icon" size={18} />
        Logout
      </div>
    </div>
  );
};

export default Sidebar;
