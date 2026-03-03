import React from 'react';
import Sidebar from '../components/Sidebar';
import { mockBookings, services, mockUsers } from '../data/mockData';

const AdminDashboard = ({ user, bookings }) => {
  const stats = {
    totalBookings: bookings.length,
    totalServices: services.length,
    totalUsers: mockUsers.length,
    pendingBookings: bookings.filter(b => b.status === 'pending').length,
    inProgressBookings: bookings.filter(b => b.status === 'in-progress').length,
    completedBookings: bookings.filter(b => b.status === 'completed').length
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard 👨💼</h1>
          <p className="text-gray-600 mb-8">System Overview</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-white border-2 border-blue-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Total Bookings</p>
                  <h2 className="text-4xl font-bold mt-2 text-blue-600">{stats.totalBookings}</h2>
                </div>
                <span className="text-5xl">📊</span>
              </div>
            </div>

            <div className="bg-white border-2 border-pink-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Total Services</p>
                  <h2 className="text-4xl font-bold mt-2 text-pink-600">{stats.totalServices}</h2>
                </div>
                <span className="text-5xl">🛠️</span>
              </div>
            </div>

            <div className="bg-white border-2 border-cyan-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Total Users</p>
                  <h2 className="text-4xl font-bold mt-2 text-cyan-600">{stats.totalUsers}</h2>
                </div>
                <span className="text-5xl">👥</span>
              </div>
            </div>

            <div className="bg-white border-2 border-yellow-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Pending</p>
                  <h2 className="text-4xl font-bold mt-2 text-yellow-600">{stats.pendingBookings}</h2>
                </div>
                <span className="text-5xl">⏳</span>
              </div>
            </div>

            <div className="bg-white border-2 border-blue-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">In Progress</p>
                  <h2 className="text-4xl font-bold mt-2 text-blue-600">{stats.inProgressBookings}</h2>
                </div>
                <span className="text-5xl">🔄</span>
              </div>
            </div>

            <div className="bg-white border-2 border-green-200 rounded-2xl p-6 shadow-md card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Completed</p>
                  <h2 className="text-4xl font-bold mt-2 text-green-600">{stats.completedBookings}</h2>
                </div>
                <span className="text-5xl">✅</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Bookings</h2>
              <div className="space-y-3">
                {bookings.slice(0, 5).map(booking => (
                  <div key={booking.id} className="border-l-4 border-blue-500 bg-gray-50 p-3 rounded">
                    <div className="flex justify-between">
                      <div>
                        <span className="font-semibold text-gray-800">{booking.serviceName}</span>
                        <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                          booking.bookedBy === 'student' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {booking.bookedBy === 'student' ? 'Student' : 'Staff'}
                        </span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        booking.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{booking.location}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Services Overview</h2>
              <div className="space-y-3">
                {services.map(service => (
                  <div key={service.id} className="bg-white border-2 border-gray-200 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{service.icon}</span>
                        <span className="font-semibold text-gray-800">{service.name}</span>
                      </div>
                      <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
                        {service.available ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
