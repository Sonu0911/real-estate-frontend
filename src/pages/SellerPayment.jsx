import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import RazorpayPayment from '../components/payment/RazorpayPayment';

const SellerPayment = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handlePaymentSuccess = () => {
    // Navigate back to dashboard
    navigate('/seller/dashboard');
  };

  if (user?.isPaid) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center bg-white rounded-xl shadow-lg p-8 max-w-md">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Payment Already Completed
          </h2>
          <p className="text-gray-600 mb-6">
            Your account is under review by admin
          </p>
          <button
            onClick={() => navigate('/seller/dashboard')}
            className="btn-primary"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-purple-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        <RazorpayPayment onSuccess={handlePaymentSuccess} />
      </div>
    </div>
  );
};

export default SellerPayment;
