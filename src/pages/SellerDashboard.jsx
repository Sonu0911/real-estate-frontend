
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiHome, FiCalendar, FiPlusCircle, FiCheckCircle, FiClock } from 'react-icons/fi';
import PropertyStats from '../components/dashboard/PropertyStats';


const SellerDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const stats = {
    totalProperties: 5,
    totalViews: 245,
    totalFavorites: 12,
    avgRating: 4.2,
    apartments: 3,
    villas: 1,
    plots: 1,
    bhk1: 1,
    bhk2: 2,
    bhk3: 2,
    bhk4: 0,
  };

  // Add safety check
  if (!user) {
  return <div>Loading...</div>;
}
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-2">
            Welcome, {user?.name || 'User'}! 🏗️
          </h1>
         
          <p className="text-green-100">
            {user?.companyName || 'Manage your property listings'}
          </p>
        </div>
         <PropertyStats stats={stats} />

        {!user?.isPaid && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-lg">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center">
                <FiClock className="text-yellow-600 text-2xl mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-yellow-800">Payment Pending</h3>
                  <p className="text-yellow-700 text-sm">Complete payment to start listing properties</p>
                </div>
              </div>
              <Link to="/seller/payment" className="btn-primary whitespace-nowrap">
                Pay Now
              </Link>
            </div>
          </div>
        )}

        {user?.isPaid && user?.isApproved === 'pending' && (
          <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8 rounded-lg">
            <div className="flex items-center">
              <FiClock className="text-blue-600 text-2xl mr-3" />
              <div>
                <h3 className="font-semibold text-blue-800">Approval Pending</h3>
                <p className="text-blue-700 text-sm">Your account is under review by admin</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FiHome className="text-2xl text-blue-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Total Properties</h3>
          </div>

          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <FiCheckCircle className="text-2xl text-green-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Approved</h3>
          </div>

          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <FiClock className="text-2xl text-yellow-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Pending</h3>
          </div>

          <div className="card hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <FiCalendar className="text-2xl text-purple-600" />
              </div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <h3 className="text-gray-600 font-medium">Appointments</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/seller/properties/create"
                className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
              >
                <FiPlusCircle className="text-2xl text-primary-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Add New Property</h3>
                  <p className="text-sm text-gray-600">List a new property</p>
                </div>
              </Link>

              <Link
                to="/seller/properties"
                className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
              >
                <FiHome className="text-2xl text-primary-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">My Properties</h3>
                  <p className="text-sm text-gray-600">View all listings</p>
                </div>
              </Link>

              <Link
                to="/seller/appointments"
                className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
              >
                <FiCalendar className="text-2xl text-primary-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Appointments</h3>
                  <p className="text-sm text-gray-600">Manage bookings</p>
                </div>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            <div className="text-center py-12 text-gray-500">
              <FiHome className="text-5xl mx-auto mb-3 opacity-50" />
              <p>No recent activity</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;