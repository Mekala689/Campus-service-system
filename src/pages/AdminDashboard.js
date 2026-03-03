import React from 'react';
import Sidebar from '../components/Sidebar';
import { mockBookings, services, mockUsers } from '../data/mockData';

const AdminDashboard = ({ user }) => {
  const stats = {
    totalBookings: mockBookings.length,
    totalServices: services.length,
    totalUsers: mockUsers.length,
    pendingBookings: mockBookings.filter(b => b.status === 'pending').length,
    inProgressBookings: mockBookings.filter(b => b.status === 'in-progress').length,
    completedBookings: mockBookings.filter(b => b.status === 'completed').length
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100">
      <Sidebar role="admin" />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard 👨💼</h1>
          <p className="text-gray-600 mb-8">System Overview</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-purple-100 text-sm font-semibold">Total Bookings</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.totalBookings}</h2>
                </div>
                <span className="text-5xl">📊</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-pink-100 text-sm font-semibold">Total Services</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.totalServices}</h2>
                </div>
                <span className="text-5xl">🛠️</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-cyan-100 text-sm font-semibold">Total Users</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.totalUsers}</h2>
                </div>
                <span className="text-5xl">👥</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-yellow-100 text-sm font-semibold">Pending</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.pendingBookings}</h2>
                </div>
                <span className="text-5xl">⏳</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-100 text-sm font-semibold">In Progress</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.inProgressBookings}</h2>
                </div>
                <span className="text-5xl">🔄</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl p-6 text-white shadow-lg card-hover">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-green-100 text-sm font-semibold">Completed</p>
                  <h2 className="text-4xl font-bold mt-2">{stats.completedBookings}</h2>
                </div>
                <span className="text-5xl">✅</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Bookings</h2>
              <div className="space-y-3">
                {mockBookings.slice(0, 5).map(booking => (
                  <div key={booking.id} className="border-l-4 border-purple-500 bg-gray-50 p-3 rounded">
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-800">{booking.serviceName}</span>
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
                  <div key={service.id} className={`bg-gradient-to-r ${service.color} p-4 rounded-lg text-white`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{service.icon}</span>
                        <span className="font-semibold">{service.name}</span>
                      </div>
                      <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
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
