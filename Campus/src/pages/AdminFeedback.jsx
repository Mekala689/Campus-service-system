import React from 'react';
import Sidebar from '../components/Sidebar';

const AdminFeedback = ({ feedbacks }) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Feedback 💬</h1>
          <p className="text-gray-600 mb-8">All user feedback</p>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="space-y-4">
              {feedbacks.length === 0 ? (
                <p className="text-gray-600 text-center py-8">No feedback yet</p>
              ) : (
                feedbacks.map(feedback => (
                  <div key={feedback.id} className="border-l-4 border-blue-500 bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-gray-800">{feedback.serviceName}</h3>
                        <span className={`inline-block mt-1 text-xs px-2 py-1 rounded-full ${
                          feedback.userRole === 'student' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
                        }`}>
                          By: {feedback.userRole === 'student' ? 'Student' : 'Staff'} - {feedback.userName}
                        </span>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < feedback.rating ? 'text-yellow-400' : 'text-gray-300'}>⭐</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700">{feedback.comment}</p>
                    <p className="text-gray-500 text-sm mt-2">{feedback.date}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminFeedback;
