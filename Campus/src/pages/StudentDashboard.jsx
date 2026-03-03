import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { mockBookings } from '../data/mockData';

const StudentDashboard = ({ user, bookings }) => {
  const navigate = useNavigate();
  const userBookings = bookings.filter(b => b.studentId === user.id && b.bookedBy === 'student');
  const stats = {
    total: userBookings.length,
    pending: userBookings.filter(b => b.status === 'pending').length,
    inProgress: userBookings.filter(b => b.status === 'in-progress').length,
    completed: userBookings.filter(b => b.status === 'completed').length
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome, {user.name}! 👋</h1>
          <p className="text-gray-600 mb-8">Roll Number: {user.rollNumber}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white border-2 border-blue-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Total Bookings</p>
                  <h2 className="text-4xl font-bold mt-2 text-blue-600">{stats.total}</h2>
                </div>
                <span className="text-5xl">📊</span>
              </div>
            </div>

            <div className="bg-white border-2 border-yellow-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Pending</p>
                  <h2 className="text-4xl font-bold mt-2 text-yellow-600">{stats.pending}</h2>
                </div>
                <span className="text-5xl">⏳</span>
              </div>
            </div>

            <div className="bg-white border-2 border-purple-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">In Progress</p>
                  <h2 className="text-4xl font-bold mt-2 text-purple-600">{stats.inProgress}</h2>
                </div>
                <span className="text-5xl">🔄</span>
              </div>
            </div>

            <div className="bg-white border-2 border-green-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Completed</p>
                  <h2 className="text-4xl font-bold mt-2 text-green-600">{stats.completed}</h2>
                </div>
                <span className="text-5xl">✅</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button onClick={() => navigate('/student/services')} className="bg-blue-600 text-white p-4 rounded-xl font-semibold hover:bg-blue-700 transition duration-300">
                📝 New Booking
              </button>
              <button onClick={() => navigate('/student/bookings')} className="bg-cyan-600 text-white p-4 rounded-xl font-semibold hover:bg-cyan-700 transition duration-300">
                📋 View Bookings
              </button>
              <button onClick={() => navigate('/student/feedback')} className="bg-green-600 text-white p-4 rounded-xl font-semibold hover:bg-green-700 transition duration-300">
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
