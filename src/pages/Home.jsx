import React from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiHeart, FiCheckCircle } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-purple-50">
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Find Your Dream Home 🏠
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Premium properties at your fingertips
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/properties" className="btn-primary text-lg px-8 py-4">
              Browse Properties
            </Link>
            <Link to="/register" className="btn-secondary text-lg px-8 py-4">
              Get Started
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="card text-center hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">🏘️</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">1000+</h3>
            <p className="text-gray-600">Properties Listed</p>
          </div>
          
          <div className="card text-center hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">😊</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">500+</h3>
            <p className="text-gray-600">Happy Customers</p>
          </div>
          
          <div className="card text-center hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">4.8/5</h3>
            <p className="text-gray-600">Average Rating</p>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose PrimeEstate?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiSearch className="text-3xl text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Search</h3>
              <p className="text-gray-600">
                Find your perfect property with advanced filters
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle className="text-3xl text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified Listings</h3>
              <p className="text-gray-600">
                All properties are verified by our team
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiHeart className="text-3xl text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Save Favorites</h3>
              <p className="text-gray-600">
                Bookmark properties and compare easily
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;