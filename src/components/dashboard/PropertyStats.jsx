import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FiTrendingUp, FiHome, FiEye, FiHeart } from 'react-icons/fi';

const PropertyStats = ({ stats }) => {
  const propertyTypeData = [
    { name: 'Apartments', value: stats?.apartments || 0 },
    { name: 'Villas', value: stats?.villas || 0 },
    { name: 'Plots', value: stats?.plots || 0 },
  ];

  const configurationData = [
    { name: '1BHK', count: stats?.bhk1 || 0 },
    { name: '2BHK', count: stats?.bhk2 || 0 },
    { name: '3BHK', count: stats?.bhk3 || 0 },
    { name: '4BHK', count: stats?.bhk4 || 0 },
  ];

  const COLORS = ['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <FiHome className="text-3xl opacity-80" />
            <FiTrendingUp className="text-xl" />
          </div>
          <h3 className="text-3xl font-bold mb-1">{stats?.totalProperties || 0}</h3>
          <p className="text-blue-100">Total Properties</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <FiEye className="text-3xl opacity-80" />
            <FiTrendingUp className="text-xl" />
          </div>
          <h3 className="text-3xl font-bold mb-1">{stats?.totalViews || 0}</h3>
          <p className="text-green-100">Total Views</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <FiHeart className="text-3xl opacity-80" />
            <FiTrendingUp className="text-xl" />
          </div>
          <h3 className="text-3xl font-bold mb-1">{stats?.totalFavorites || 0}</h3>
          <p className="text-purple-100">Favorites</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl opacity-80">⭐</span>
            <FiTrendingUp className="text-xl" />
          </div>
          <h3 className="text-3xl font-bold mb-1">{stats?.avgRating?.toFixed(1) || '0.0'}</h3>
          <p className="text-orange-100">Avg Rating</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configuration Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Property Configuration</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={configurationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Property Type Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Property Types</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={propertyTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {propertyTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PropertyStats;