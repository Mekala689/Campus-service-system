import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { mockBookings } from '../data/mockData';

const AdminBookings = ({ user, bookings, updateBookingStatus }) => {
  const [editingId, setEditingId] = useState(null);
  const [newStatus, setNewStatus] = useState('');

  const handleStatusChange = (bookingId) => {
    updateBookingStatus(bookingId, newStatus);
    setEditingId(null);
  };
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">All Bookings 📋</h1>
          <p className="text-gray-600 mb-8">Manage all service bookings</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {bookings.map(booking => (
              <div key={booking.id} className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{booking.serviceName}</h3>
                    <p className="text-gray-600 text-sm">Booking ID: #{booking.id}</p>
                    {booking.bookedBy && (
                      <span className={`inline-block mt-1 text-xs px-2 py-1 rounded-full ${
                        booking.bookedBy === 'student' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        Booked by: {booking.bookedBy === 'student' ? 'Student' : 'Staff'}
                      </span>
                    )}
                  </div>
                  {editingId === booking.id ? (
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      className="px-3 py-1 border-2 border-blue-500 rounded-lg text-sm font-bold"
                    >
                      <option value="pending">PENDING</option>
                      <option value="in-progress">IN PROGRESS</option>
                      <option value="completed">COMPLETED</option>
                    </select>
                  ) : (
                    <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700 border-yellow-300' :
                      booking.status === 'in-progress' ? 'bg-blue-100 text-blue-700 border-blue-300' :
                      'bg-green-100 text-green-700 border-green-300'
                    }`}>
                      {booking.status.toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="space-y-2 text-gray-700 mb-4">
                  <p><span className="font-semibold">📍 Location:</span> {booking.location}</p>
                  <p><span className="font-semibold">📍d Issue:</span> {booking.description}</p>
                  <p><span className="font-semibold">📅 Date:</span> {booking.date}</p>
                  <p><span className="font-semibold">⏰ Time:</span> {booking.time}</p>
                </div>
                {editingId === booking.id ? (
                  <div className="flex space-x-2">
                    <button onClick={() => handleStatusChange(booking.id)} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                      Save
                    </button>
                    <button onClick={() => setEditingId(null)} className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button onClick={() => { setEditingId(booking.id); setNewStatus(booking.status); }} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                    Update Status
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminBookings;
