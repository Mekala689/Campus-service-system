import React from 'react';
import Sidebar from '../components/Sidebar';
import { mockBookings } from '../data/mockData';

const StudentDashboard = ({ user }) => {
  const userBookings = mockBookings.filter(b => b.studentId === user.id);
  const stats = {
    total: userBookings.length,
    pending: userBookings.filter(b => b.status === 'pending').length,
    inProgress: userBookings.filter(b => b.status === 'in-progress').length,
    completed: userBookings.filter(b => b.status === 'completed').length
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-100 to-pink-100">
      <Sidebar role="student" />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome, {user.name}! 👋</h1>
          <p className="text-gray-600 mb-8">Roll Number: {user.rollNumber}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-100 text-sm font-semibold">Total Bookings</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.total}</h2>
                </div>
                <span className="text-5xl">📊</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-yellow-100 text-sm font-semibold">Pending</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.pending}</h2>
                </div>
                <span className="text-5xl">⏳</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-purple-100 text-sm font-semibold">In Progress</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.inProgress}</h2>
                </div>
                <span className="text-5xl">🔄</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-green-100 text-sm font-semibold">Completed</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.completed}</h2>
                </div>
                <span className="text-5xl">✅</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-xl font-semibold hover:shadow-lg transition duration-300">
                📝 New Booking
              </button>
              <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-4 rounded-xl font-semibold hover:shadow-lg transition duration-300">
                📋 View Bookings
              </button>
              <button className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-4 rounded-xl font-semibold hover:shadow-lg transition duration-300">
                💬 Give Feedback
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
