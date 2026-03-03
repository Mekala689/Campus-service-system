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
    { path: '/staff/assignments', icon: '📝', label: 'Assignments' }
  ];

  const adminLinks = [
    { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin/services', icon: '⚙️', label: 'Manage Services' },
    { path: '/admin/bookings', icon: '📋', label: 'All Bookings' },
    { path: '/admin/users', icon: '👥', label: 'Users' }
  ];

  const links = role === 'student' ? studentLinks : role === 'staff' ? staffLinks : adminLinks;

  return (
    <div className="w-64 bg-gradient-to-b from-purple-700 to-indigo-800 min-h-screen p-6 shadow-xl">
      <div className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition duration-300 ${
              location.pathname === link.path
                ? 'bg-white text-purple-700 shadow-lg'
                : 'text-white hover:bg-purple-600'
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
