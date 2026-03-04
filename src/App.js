import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { store } from './redux/store';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';


// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/register'
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import BuyerDashboard from './pages/BuyerDashboard';
import SellerDashboard from './pages/SellerDashboard';
import AdminDashboard from './pages/AdminDashboard'; 
import ProtectedRoute from './components/auth/ProtectedRoute';
import NotFound from './pages/NotFound';
import SellerPayment from './pages/SellerPayment';
import PropertyCompare from './pages/PropertyCompare';


function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          
          <main className="flex-grow">
      

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/properties" element={<Properties />} />
  <Route path="/properties/:id" element={<PropertyDetail />} />
  <Route path="/compare" element={<PropertyCompare />} />

  
  {/* Protected Routes */}
  <Route 
  path="/seller/payment" 
  element={
    <ProtectedRoute allowedRoles={['seller']}>
      <SellerPayment />
    </ProtectedRoute>
  } 
/>
  <Route 
    path="/dashboard" 
    element={
      <ProtectedRoute allowedRoles={['buyer']}>
        <BuyerDashboard />
      </ProtectedRoute>
    } 
  />
  <Route 
    path="/seller/dashboard" 
    element={
      <ProtectedRoute allowedRoles={['seller']}>
        <SellerDashboard />
      </ProtectedRoute>
    } 
  />
  <Route 
    path="/admin/dashboard" 
    element={
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminDashboard />
      </ProtectedRoute>
    } 
  />
  
  {/* 404 Page */}
  <Route path="*" element={<NotFound />} />
</Routes>
          </main>
          
          <Footer />
          
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            closeOnClick
            draggable
            pauseOnHover
            theme="light"
          />
        </div>
      </Router>
    </Provider>
  );
}

export default App;