import React, { useState } from "react";
import "./notification.css";

/*
Usage:
This component renders a notifications page with a sidebar, top bar, search functionality, and a table of notifications.  
It includes a child component for individual notifications, which displays the title, description, category, time, and status of each notification.
The notifications are filtered based on the search input, and if no notifications match, a message is displayed.
return <NotificationsPage />;
*/

// Child component for a single notification
function NotificationItem({ title, description, category, time, color, status }) {
  return (
    <tr className={status ? "notification-row-active" : ""}>
      <td className="notification-cell">
        <span
          className="notification-dot"
          style={{ background: color }}
        ></span>
        <span className="notification-title">{title}</span>
        <span className="notification-description">{description}</span>
      </td>
      <td className="notification-cell">{category}</td>
      <td className="notification-cell">{time}</td>
      <td className="notification-cell">
        <span
          className="notification-status"
          style={{ background: status ? "#47e09b" : "#c3c3c3" }}
        ></span>
      </td>
    </tr>
  );
}

// Parent component
const notifications = [
  {
    id: 1,
    title: "Notification 1",
    description: "A dummy text for printing and typesetting industry.",
    category: "Example",
    time: "1 minute ago",
    color: "#2f6ce1",
    status: true,
  },
  {
    id: 2,
    title: "Notification 2",
    description: "Dummy text ever since printer took galley.",
    category: "Example",
    time: "7 minutes ago",
    color: "#13C4A3",
    status: true,
  },
  {
    id: 3,
    title: "Notification 3",
    description: "Remaining essentially unchanged.",
    category: "Example",
    time: "10 minutes ago",
    color: "#FFBA08",
    status: false,
  },
  {
    id: 4,
    title: "Notification 4",
    description: "Dummy dummy dummy text.",
    category: "Example",
    time: "1 hour ago",
    color: "#EA5252",
    status: false,
  },
  {
    id: 5,
    title: "Chandu noti",
    description: "Dummy dounout dummy text.",
    category: "Example",
    time: "1 century ago",
    color: "#a0b0e2ff",
    status: true,
  },
];

export default function NotificationsPage() {
  const [search, setSearch] = useState("");

  // Filter notifications based on search input (case-insensitive)
  const filteredNotifications = notifications.filter((n) =>
    (n.title + " " + n.description + " " + n.category + " " + n.time)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="notifications-root">
      <div className="notifications-container">
        {/* Sidebar */}
        <div className="notifications-sidebar">
          <div className="notifications-sidebar-top"></div>
          <div className="notifications-sidebar-bottom"></div>
        </div>

        {/* Main Content */}
        <div className="notifications-main">
          {/* Top bar */}
          <div className="notifications-topbar">
            <div className="notifications-topbar-user">
              <span className="notifications-username">John Doe</span>
              <span className="notifications-usericon">
                {/* Simple user icon SVG */}
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ verticalAlign: "middle" }}
                >
                  <circle cx="14" cy="14" r="14" fill="#49a672" />
                  <circle cx="14" cy="11" r="5" fill="#fff" />
                  <ellipse cx="14" cy="21" rx="7" ry="4" fill="#fff" />
                </svg>
              </span>
            </div>
          </div>

          <h1 className="notifications-title">Notifications</h1>
          <div className="notifications-desc">
            Stay updated with the notifications
          </div>

          {/* Actions */}
          <div className="notifications-actions">
            <input
              type="text"
              placeholder="Search notifications..."
              className="notifications-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="notifications-filter-btn">
              {/* Simple filter icon using SVG */}
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path
                  d="M3 5h14M6 10h8M9 15h2"
                  stroke="#888"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Notifications Table */}
          <table className="notifications-table">
            <thead>
              <tr>
                <th>Notification</th>
                <th>Category</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((n) => (
                  <NotificationItem
                    key={n.id}
                    title={n.title}
                    description={n.description}
                    category={n.category}
                    time={n.time}
                    color={n.color}
                    status={n.status}
                  />
                ))
              ) : (
                <tr>
                  <td className="notification-cell" colSpan={4} style={{ textAlign: "center", color: "#888" }}>
                    No notifications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
