import React from 'react';

const BookingCard = ({ booking }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 card-hover border-l-4 border-blue-500">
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
        <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${getStatusColor(booking.status)}`}>
          {booking.status.toUpperCase()}
        </span>
      </div>
      
      <div className="space-y-2 text-gray-700">
        <p><span className="font-semibold">📍 Location:</span> {booking.location}</p>
        <p><span className="font-semibold">📝 Issue:</span> {booking.description}</p>
        <p><span className="font-semibold">📅 Date:</span> {booking.date}</p>
        <p><span className="font-semibold">⏰ Time:</span> {booking.time}</p>
        {booking.staffAssigned && (
          <p><span className="font-semibold">👤 Staff:</span> {booking.staffAssigned}</p>
        )}
      </div>
    </div>
  );
};

export default BookingCard;
