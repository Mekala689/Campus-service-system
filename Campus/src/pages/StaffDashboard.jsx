import React from 'react';
import Sidebar from '../components/Sidebar';
import { mockBookings } from '../data/mockData';

const StaffDashboard = ({ user, bookings }) => {
  const userBookings = bookings.filter(b => b.studentId === user.id && b.bookedBy === 'staff');
  const assignments = userBookings;
  
  const stats = {
    total: userBookings.length,
    pending: userBookings.filter(b => b.status === 'pending').length,
    inProgress: userBookings.filter(b => b.status === 'in-progress').length,
    completed: userBookings.filter(b => b.status === 'completed').length
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="staff" />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Staff Dashboard 👨🔧</h1>
          <p className="text-gray-600 mb-8">Welcome, {user.name}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white border-2 border-orange-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Total Assignments</p>
                  <h2 className="text-4xl font-bold mt-2 text-orange-600">{stats.total}</h2>
                </div>
                <span className="text-5xl">📋</span>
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

            <div className="bg-white border-2 border-blue-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">In Progress</p>
                  <h2 className="text-4xl font-bold mt-2 text-blue-600">{stats.inProgress}</h2>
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
            <h2 className="text-2xl font-bold text-gray-800 mb-4">My Bookings</h2>
            <div className="space-y-4">
              {assignments.slice(0, 5).map(booking => (
                <div key={booking.id} className="border-l-4 border-blue-500 bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-800">{booking.serviceName}</h3>
                      <p className="text-gray-600 text-sm">{booking.location}</p>
                      <p className="text-gray-600 text-sm">{booking.description}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {booking.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
