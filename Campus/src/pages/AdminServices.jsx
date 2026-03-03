import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { services } from '../data/mockData';

const AdminServices = ({ user }) => {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const handleEdit = (service) => {
    setEditingId(service.id);
    setEditName(service.name);
    setEditDesc(service.description);
  };

  const handleSave = () => {
    alert(`Saved: ${editName}`);
    setEditingId(null);
  };
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      
      <div className="flex-1 p-8">
        <div className="fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Manage Services ⚙️</h1>
          <p className="text-gray-600 mb-8">Configure and manage all services</p>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="space-y-4">
              {services.map(service => (
                <div key={service.id} className="bg-white border-2 border-gray-200 p-6 rounded-lg">
                  {editingId === service.id ? (
                    <div className="space-y-4">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={editDesc}
                        onChange={(e) => setEditDesc(e.target.value)}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                      <div className="flex space-x-2">
                        <button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                          Save
                        </button>
                        <button onClick={() => setEditingId(null)} className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-4xl">{service.icon}</span>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{service.name}</h3>
                          <p className="text-gray-600">{service.description}</p>
                        </div>
                      </div>
                      <button onClick={() => handleEdit(service)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                        Edit
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminServices;
