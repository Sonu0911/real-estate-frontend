import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiHeart, FiCalendar, FiUser, FiMapPin } from 'react-icons/fi';

const BuyerDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-primary-100">
            Manage your property interests and appointments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-100 rounded-lg">
                <FiHeart className="text-2xl text-red-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Favorites</h3>
          </div>

          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FiCalendar className="text-2xl text-blue-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Appointments</h3>
          </div>

          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <FiMapPin className="text-2xl text-green-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Views</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/properties"
              className="p-6 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all text-center"
            >
              <FiMapPin className="text-3xl text-primary-600 mx-auto mb-3" />
              <h3 className="font-semibold">Browse Properties</h3>
            </Link>

            <Link
              to="/favorites"
              className="p-6 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all text-center"
            >
              <FiHeart className="text-3xl text-primary-600 mx-auto mb-3" />
              <h3 className="font-semibold">My Favorites</h3>
            </Link>

            <Link
              to="/appointments"
              className="p-6 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all text-center"
            >
              <FiCalendar className="text-3xl text-primary-600 mx-auto mb-3" />
              <h3 className="font-semibold">Appointments</h3>
            </Link>

            <Link
              to="/profile"
              className="p-6 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all text-center"
            >
              <FiUser className="text-3xl text-primary-600 mx-auto mb-3" />
              <h3 className="font-semibold">Profile</h3>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;