import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiMapPin, FiMaximize2, FiCheckSquare, FiSquare } from 'react-icons/fi';


const PropertyCard = ({ 
  property, 
  isFavorite, 
  onFavoriteToggle,
  isCompareMode = false,
  isSelected = false,
  onCompareToggle 
}) => {
  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(2)} Lac`;
  };

  const defaultImage = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800';

  return (
    <div className="card group hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
      
      {/* Compare Checkbox (if in compare mode) */}
      {isCompareMode && (
        <div className="absolute top-4 left-4 z-20">
          <button
            onClick={(e) => {
              e.preventDefault();
              onCompareToggle(property._id);
            }}
            className="p-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-all"
          >
            {isSelected ? (
              <FiCheckSquare className="text-2xl text-primary-600" />
            ) : (
              <FiSquare className="text-2xl text-gray-400" />
            )}
          </button>
        </div>
      )}

      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <Link to={`/properties/${property._id}`}>
          <img
            src={property.media?.images?.[0] || defaultImage}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.target.src = defaultImage;
            }}
          />
        </Link>

        {/* Premium Badge */}
        {property.isPremium && (
          <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
            ⭐ Premium
          </div>
        )}

        {/* Favorite Button */}
        {!isCompareMode && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onFavoriteToggle(property._id);
            }}
            className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-sm transition-all ${
              isFavorite
                ? 'bg-red-500 text-white'
                : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
            }`}
          >
            <FiHeart className={isFavorite ? 'fill-current' : ''} />
          </button>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-primary-600">
            {formatPrice(property.price)}
          </span>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            {property.configuration}
          </span>
        </div>

        {/* Title */}
        <Link to={`/properties/${property._id}`}>
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 hover:text-primary-600 transition-colors">
            {property.title}
          </h3>
        </Link>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-4">
          <FiMapPin className="mr-2 flex-shrink-0" />
          <span className="text-sm line-clamp-1">
            {property.location?.locality}, {property.location?.city}
          </span>
        </div>

        {/* Property Details */}
        <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center text-sm text-gray-600">
            <FiMaximize2 className="mr-2 text-primary-600" />
            <span>{property.area?.value} {property.area?.unit}</span>
          </div>
          <div className="text-sm text-gray-600 capitalize">
            {property.furnishingStatus}
          </div>
        </div>

        {/* Seller Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mr-2">
              <span className="text-white text-xs font-semibold">
                {property.seller?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-xs text-gray-500">Listed by</p>
              <p className="text-sm font-medium text-gray-800 line-clamp-1">
                {property.seller?.name}
              </p>
            </div>
          </div>

          <Link
            to={`/properties/${property._id}`}
            className="text-primary-600 hover:text-primary-700 font-medium text-sm"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;