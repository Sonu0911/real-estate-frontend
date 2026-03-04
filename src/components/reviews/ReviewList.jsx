import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from '../../api/axios';
import { FiStar, FiThumbsUp, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ReviewList = ({ propertyId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ratingDistribution, setRatingDistribution] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchReviews();
  }, [propertyId]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/reviews/property/${propertyId}`);
      setReviews(response.data.data.reviews);
      const dist = response.data.data.ratingDistribution;
      setRatingDistribution(dist);
      const total = dist.reduce((acc, item) => acc + item.count, 0);
      const sum = dist.reduce((acc, item) => acc + (item._id * item.count), 0);
      setAverageRating(total > 0 ? (sum / total).toFixed(1) : 0);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkHelpful = async (reviewId) => {
    try {
      await axios.post(`/reviews/${reviewId}/helpful`);
      toast.success('Marked as helpful!');
      fetchReviews();
    } catch (error) {
      toast.error('Failed to mark as helpful');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      await axios.delete(`/reviews/${reviewId}`);
      toast.success('Review deleted successfully');
      fetchReviews();
    } catch (error) {
      toast.error('Failed to delete review');
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <FiStar key={index} className={`${index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
    ));
  };

  const getRatingCount = (rating) => {
    const dist = ratingDistribution.find(d => d._id === rating);
    return dist ? dist.count : 0;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Reviews & Ratings</h2>
      <div className="mb-8 pb-6 border-b">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start mb-2">
              <span className="text-5xl font-bold text-gray-900 mr-3">{averageRating}</span>
              <div>
                <div className="flex items-center">{renderStars(Math.round(averageRating))}</div>
                <p className="text-sm text-gray-600 mt-1">{reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}</p>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = getRatingCount(rating);
              const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
              return (
                <div key={rating} className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600 w-8">{rating} ⭐</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-400 transition-all duration-300" style={{ width: `${percentage}%` }} />
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {reviews.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">💬</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No Reviews Yet</h3>
          <p className="text-gray-600">Be the first to review this property!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review._id} className="border-b last:border-b-0 pb-6 last:pb-0">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold">{review.user?.name?.charAt(0).toUpperCase()}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.user?.name}</h4>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">{renderStars(review.rating)}</div>
                      <span className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
                {user && user._id === review.user?._id && (
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-600 hover:text-red-600 transition-colors" onClick={() => handleDeleteReview(review._id)}>
                      <FiTrash2 />
                    </button>
                  </div>
                )}
              </div>
              <h5 className="font-semibold text-gray-900 mb-2">{review.title}</h5>
              <p className="text-gray-700 mb-3">{review.comment}</p>
              <button onClick={() => handleMarkHelpful(review._id)} className="flex items-center text-sm text-gray-600 hover:text-primary-600 transition-colors">
                <FiThumbsUp className="mr-1" />Helpful ({review.helpful || 0})
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewList;