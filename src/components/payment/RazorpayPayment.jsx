import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateUser } from "../../redux/slices/authSlice";
import axios from "../../api/axios";
import { toast } from "react-toastify";
import { FiDollarSign, FiCheckCircle } from "react-icons/fi";

const RazorpayPayment = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const amount = 5000;

  const handlePayment = async () => {
    try {
      setLoading(true);

      const { data } = await axios.post("/users/create-payment-order", {
        amount,
      });

      const options = {
        key: data.data.keyId,
        amount: data.data.amount,
        currency: data.data.currency,
        name: "PrimeEstate",
        description: "Seller Registration Fee",
        order_id: data.data.orderId,
        handler: async function (response) {
          try {
            const verifyResponse = await axios.post("/users/verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (verifyResponse.data.status === "success") {
              dispatch(updateUser(verifyResponse.data.data.user));
              toast.success(
                "Payment successful! 🎉 Your account will be reviewed by admin.",
              );
              onSuccess && onSuccess();
            }
          } catch (error) {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: user?.phone || "",
        },
        theme: {
          color: "#0ea5e9",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        toast.error("Payment failed! Please try again.");
      });

      razorpay.open();
    } catch (error) {
      toast.error(error.response?.data?.message || "Payment initiation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleMockPayment = async () => {
    try {
      setLoading(true);

      const response = await axios.post("/users/mock-payment");

      if (response.data.status === "success") {
        dispatch(updateUser(response.data.data.user));
        toast.success(
          "Payment successful! 🎉 Your account will be reviewed by admin.",
        );

        setTimeout(() => {
          onSuccess && onSuccess();
        }, 1000);
      }
    } catch (error) {
      toast.error(
        "Payment failed: " + (error.response?.data?.message || error.message),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiDollarSign className="text-3xl text-primary-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Complete Your Payment
        </h2>
        <p className="text-gray-600">One-time registration fee for sellers</p>
      </div>

      <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-gray-700 font-medium">Registration Fee</span>
          <span className="text-3xl font-bold text-primary-600">₹5,000</span>
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
            <span>List unlimited properties</span>
          </div>
          <div className="flex items-center">
            <FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
            <span>Priority customer support</span>
          </div>
          <div className="flex items-center">
            <FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
            <span>Analytics dashboard</span>
          </div>
          <div className="flex items-center">
            <FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
            <span>Verified seller badge</span>
          </div>
        </div>
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed mb-3"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Processing...
          </span>
        ) : (
          <>
            <FiDollarSign className="inline mr-2" />
            Pay ₹5,000 with Razorpay
          </>
        )}
      </button>

      <button
        onClick={handleMockPayment}
        disabled={loading}
        className="w-full btn-secondary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Processing..." : "💳 Mock Payment (Testing)"}
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">
        🔒 Secure payment powered by Razorpay
      </p>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-xs text-blue-800 font-medium mb-2">
          💡 Test Mode Active
        </p>
        <p className="text-xs text-blue-700">
          Use <strong>Mock Payment</strong> button for testing.
          <br />
          Or use card: <strong>4111 1111 1111 1111</strong> for Razorpay.
        </p>
      </div>
    </div>
  );
};

export default RazorpayPayment;
