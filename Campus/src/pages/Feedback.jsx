import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { mockBookings } from '../data/mockData';

const Feedback = ({ user, bookings, addFeedback }) => {
  console.log('User:', user);
  console.log('All bookings:', bookings);
  
  const completedBookings = bookings.filter(
    b => b.studentId === user.id && b.status === 'completed'
  );
  
  console.log('Completed bookings:', completedBookings);

  const [selectedBooking, setSelectedBooking] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedBookingData = completedBookings.find(b => b.id === parseInt(selectedBooking));
    addFeedback({
      bookingId: selectedBooking,
      serviceName: selectedBookingData.serviceName,
      userName: user.name,
      userRole: user.role,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedBooking('');
      setRating(0);
      setComment('');
    }, 2000);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role={user.role} />
      
      <div className="flex-1 p-8">
        <div className="max-w-3xl mx-auto fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Feedback 💬</h1>
          <p className="text-gray-600 mb-8">Share your experience with our services</p>

          {submitted && (
            <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded">
              Thank you for your feedback! 🎉
            </div>
          )}

          {completedBookings.length === 0 ? (
            <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-6 rounded">
              No completed bookings available for feedback. Complete a service booking first.
            </div>
          ) : null}

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Select Service</label>
                <select
                  value={selectedBooking}
                  onChange={(e) => setSelectedBooking(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-purple-500 focus:outline-none transition"
                  required
                >
                  <option value="">Choose a completed booking...</option>
                  {completedBookings.map(booking => (
                    <option key={booking.id} value={booking.id}>
                      {booking.serviceName} - {booking.date}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`text-4xl transition ${
                        star <= rating ? 'text-yellow-400' : 'text-gray-300'
                      } hover:scale-110`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Comments</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-purple-500 focus:outline-none transition"
                  rows="5"
                  placeholder="Share your experience..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition duration-300"
              >
                Submit Feedback
              </button>
            </form>
          </div>

          <div className="mt-8 bg-blue-600 rounded-2xl p-6 text-white">
            <h3 className="text-xl font-bold mb-2">Your feedback matters! 💡</h3>
            <p>Help us improve our services by sharing your honest feedback.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
