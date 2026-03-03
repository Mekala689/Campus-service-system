import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { mockUsers } from '../data/mockData';

const AdminUsers = ({ user, users }) => {
  console.log('AdminUsers - users:', users);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');

  const handleEdit = (u) => {
    setEditingId(u.id);
    setEditName(u.name);
    setEditEmail(u.email);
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
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Users 👥</h1>
          <p className="text-gray-600 mb-8">Manage all system users</p>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">All Registered Users</h2>
            <div className="space-y-4">
              {users.map(u => (
                <div key={u.id} className="border-l-4 border-blue-500 bg-gray-50 p-4 rounded-lg">
                  {editingId === u.id ? (
                    <div className="space-y-4">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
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
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-gray-800">{u.name}</h3>
                        <p className="text-gray-600 text-sm">{u.email}</p>
                        <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold ${
                          u.role === 'admin' ? 'bg-red-100 text-red-700' :
                          u.role === 'staff' ? 'bg-blue-100 text-blue-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {u.role.toUpperCase()}
                        </span>
                      </div>
                      <button onClick={() => handleEdit(u)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition">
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

export default AdminUsers;
