import React from 'react';
import { useNavigate } from 'react-router-dom';

const ServiceCard = ({ service, user }) => {
  const navigate = useNavigate();

  return (
    <div className="card-hover bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
         onClick={() => navigate(user?.role === 'staff' ? '/staff/book' : '/student/book', { state: { service } })}>
      <div className="bg-white border-2 border-gray-200 p-6 text-center">
        <span className="text-6xl">{service.icon}</span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
        <p className="text-gray-600 mb-4">{service.description}</p>
        <div className="flex justify-between items-center">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            service.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {service.available ? '✓ Available' : '✗ Unavailable'}
          </span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
