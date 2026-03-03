import React from 'react';
import Sidebar from '../components/Sidebar';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/mockData';

const Services = ({ user }) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role={user?.role || 'student'} />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Available Services 🛠️</h1>
          <p className="text-gray-600 mb-8">Choose a service to book</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(service => (
              <ServiceCard key={service.id} service={service} user={user} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
