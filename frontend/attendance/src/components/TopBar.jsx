import React from 'react';
import { Settings, User } from 'lucide-react';

const TopBar = ({ searchQuery, onSearchChange }) => {
  const handleFilterClick = () => {
    // Placeholder for filter functionality
    alert('Advanced filters would be implemented here');
  };

  return (
    <div className="top-bar">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search volunteers..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button className="filter-btn" onClick={handleFilterClick}>
          <Settings size={16} />
        </button>
      </div>
      
      <div className="user-profile">
        <span className="admin-badge">Admin</span>
        <div className="profile-avatar">
          <User size={16} />
        </div>
      </div>
    </div>
  );
};

export default TopBar;
