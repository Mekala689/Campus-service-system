import React from 'react';
import Sidebar from '../components/Sidebar';
import BookingCard from '../components/BookingCard';
import { mockBookings } from '../data/mockData';

const Bookings = ({ user, bookings }) => {
  const userBookings = bookings.filter(b => b.studentId === user.id && (user.role === 'student' ? b.bookedBy === 'student' : b.bookedBy === 'staff'));

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Bookings 📋</h1>
          <p className="text-gray-600 mb-8">Track your service requests</p>

          {userBookings.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <span className="text-6xl">📭</span>
              <h2 className="text-2xl font-bold text-gray-800 mt-4">No bookings yet</h2>
              <p className="text-gray-600 mt-2">Start by booking a service</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {userBookings.map(booking => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Bookings;
