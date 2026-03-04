import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from '../../api/axios';
import { FiStar } from 'react-icons/fi';
import { toast } from 'react-toastify';

const AddReview = ({ propertyId, onReviewAdded }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info('Please login to add a review');
      navigate('/login');
      return;
    }
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    try {
      setLoading(true);
      await axios.post('/reviews', { propertyId, rating, title, comment });
      toast.success('Review added successfully!');
      setRating(0);
      setTitle('');
      setComment('');
      if (onReviewAdded) onReviewAdded();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add review');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
        <p className="text-blue-800 mb-4">Please login to write a review</p>
        <button onClick={() => navigate('/login')} className="btn-primary">Login to Review</button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Write a Review</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Rating *</label>
          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} type="button" onClick={() => setRating(star)} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)} className="focus:outline-none transition-transform hover:scale-110">
                <FiStar className={`text-3xl ${star <= (hoverRating || rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
              </button>
            ))}
            {rating > 0 && (
              <span className="ml-3 text-gray-600">
                {rating === 5 && '⭐ Excellent'}
                {rating === 4 && '👍 Very Good'}
                {rating === 3 && '😊 Good'}
                {rating === 2 && '😐 Fair'}
                {rating === 1 && '😞 Poor'}
              </span>
            )}
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Review Title *</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Summarize your experience" maxLength={100} required className="input-field" />
          <p className="text-xs text-gray-500 mt-1">{title.length}/100 characters</p>
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Your Review *</label>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share your experience with this property..." rows={4} maxLength={500} required className="input-field resize-none" />
          <p className="text-xs text-gray-500 mt-1">{comment.length}/500 characters</p>
        </div>
        <button type="submit" disabled={loading || rating === 0} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
          {loading ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
};

export default AddReview;