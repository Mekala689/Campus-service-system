import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ role }) => {
  const location = useLocation();

  const studentLinks = [
    { path: '/student/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/student/services', icon: '🛠️', label: 'Services' },
    { path: '/student/bookings', icon: '📋', label: 'My Bookings' },
    { path: '/student/feedback', icon: '💬', label: 'Feedback' }
  ];

  const staffLinks = [
    { path: '/staff/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/staff/services', icon: '🛠️', label: 'Services' },
    { path: '/staff/bookings', icon: '📋', label: 'My Bookings' },
    { path: '/staff/feedback', icon: '💬', label: 'Feedback' }
  ];

  const adminLinks = [
    { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin/services', icon: '⚙️', label: 'Manage Services' },
    { path: '/admin/bookings', icon: '📋', label: 'All Bookings' },
    { path: '/admin/feedback', icon: '💬', label: 'Feedback' }
  ];

  const links = role === 'student' ? studentLinks : role === 'staff' ? staffLinks : adminLinks;

  return (
    <div className="w-64 bg-gray-50 min-h-screen p-6 shadow-lg border-r border-gray-200">
      <div className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition duration-300 ${
              location.pathname === link.path
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="text-2xl">{link.icon}</span>
            <span className="font-semibold">{link.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
