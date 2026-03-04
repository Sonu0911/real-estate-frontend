import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import { FiHome, FiHeart, FiCalendar, FiLogOut, FiMenu, FiX, FiSearch } from 'react-icons/fi';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-primary-500 p-2 rounded-lg group-hover:bg-primary-600 transition-all">
              <FiHome className="text-white text-2xl" />
            </div>
            <span className="text-2xl font-bold text-gray-900">
              Prime<span className="text-primary-600">Estate</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/properties" className="nav-link flex items-center space-x-1">
              <FiSearch className="text-lg" />
              <span>Properties</span>
            </Link>
            
            {isAuthenticated ? (
  <>
    {user?.role === 'buyer' && (
      <>
        <Link to="/dashboard" className="nav-link">
          Dashboard
        </Link>
        <Link to="/favorites" className="nav-link flex items-center space-x-1">
          <FiHeart className="text-lg" />
          <span>Favorites</span>
        </Link>
        <Link to="/appointments" className="nav-link flex items-center space-x-1">
          <FiCalendar className="text-lg" />
          <span>Appointments</span>
        </Link>
      </>
    )}
    
    {user?.role === 'seller' && (
      <Link to="/seller/dashboard" className="nav-link">
        Dashboard
      </Link>
    )}
    
    {user?.role === 'admin' && (
      <Link to="/admin/dashboard" className="nav-link">
        Admin Panel
      </Link>
    )}

                {/* User Profile */}
                <div className="flex items-center space-x-4">
                  <Link 
                    to="/profile" 
                    className="flex items-center space-x-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition-all"
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {user?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-800">{user?.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                    </div>
                  </Link>
                  
                  <button
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all"
                    title="Logout"
                  >
                    <FiLogOut className="text-xl" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="btn-secondary">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-600 hover:text-primary-600 p-2"
          >
            {mobileMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t animate-fadeIn">
          <div className="px-4 py-4 space-y-3">
            <Link 
              to="/properties" 
              className="block py-3 px-4 hover:bg-gray-50 rounded-lg transition-all"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="flex items-center space-x-3">
                <FiSearch className="text-primary-600" />
                <span>Properties</span>
              </div>
            </Link>
            
            {isAuthenticated ? (
              <>
                {user?.role === 'buyer' && (
                  <>
                    <Link 
                      to="/favorites" 
                      className="block py-3 px-4 hover:bg-gray-50 rounded-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="flex items-center space-x-3">
                        <FiHeart className="text-primary-600" />
                        <span>Favorites</span>
                      </div>
                    </Link>
                    <Link 
                      to="/appointments" 
                      className="block py-3 px-4 hover:bg-gray-50 rounded-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="flex items-center space-x-3">
                        <FiCalendar className="text-primary-600" />
                        <span>Appointments</span>
                      </div>
                    </Link>
                  </>
                )}
                
                <div className="border-t pt-3">
                  <div className="flex items-center space-x-3 px-4 py-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {user?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{user?.name}</p>
                      <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleLogout}
                    className="w-full mt-3 bg-red-50 text-red-600 py-3 px-4 rounded-lg font-medium hover:bg-red-100 transition-all"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-2 pt-2">
                <Link 
                  to="/login" 
                  className="block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <button className="w-full btn-secondary">Login</button>
                </Link>
                <Link 
                  to="/register" 
                  className="block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <button className="w-full btn-primary">Sign Up</button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;