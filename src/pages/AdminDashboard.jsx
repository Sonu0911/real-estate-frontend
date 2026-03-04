 import React from 'react';
import { useSelector } from 'react-redux';
import { FiUsers, FiHome, FiCheckCircle, FiClock } from 'react-icons/fi';

const AdminDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-2">
            Admin Dashboard 🔐
          </h1>
          <p className="text-indigo-100">
            Welcome, {user?.name}! Manage the platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FiUsers className="text-2xl text-blue-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Total Users</h3>
          </div>

          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <FiHome className="text-2xl text-green-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Properties</h3>
          </div>

          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <FiClock className="text-2xl text-yellow-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Pending Approvals</h3>
          </div>

          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <FiCheckCircle className="text-2xl text-purple-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Approved</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Pending Sellers</h2>
            <div className="text-center py-12 text-gray-500">
              <FiUsers className="text-5xl mx-auto mb-3 opacity-50" />
              <p>No pending sellers</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Pending Properties</h2>
            <div className="text-center py-12 text-gray-500">
              <FiHome className="text-5xl mx-auto mb-3 opacity-50" />
              <p>No pending properties</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;