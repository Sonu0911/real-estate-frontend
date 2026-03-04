import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { FiCheckCircle, FiX, FiArrowLeft, FiMapPin, FiHome, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Loading from '../components/common/Loading';

const PropertyCompare = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ids = searchParams.get('ids');
    if (!ids) {
      toast.error('No properties selected for comparison');
      navigate('/properties');
      return;
    }

    const propertyIds = ids.split(',');
    
    if (propertyIds.length < 2 || propertyIds.length > 3) {
      toast.error('Please select 2-3 properties to compare');
      navigate('/properties');
      return;
    }

    fetchComparison(propertyIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const fetchComparison = async (propertyIds) => {
    try {
      setLoading(true);
      const response = await axios.post('/properties/compare', { propertyIds });
      setProperties(response.data.data.properties);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to compare properties');
      navigate('/properties');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
    return `₹${(price / 100000).toFixed(2)} Lac`;
  };

  const removeProperty = (propertyId) => {
    const remainingIds = properties
      .filter(p => p.id !== propertyId)
      .map(p => p.id);
    
    if (remainingIds.length < 2) {
      toast.error('Minimum 2 properties required for comparison');
      navigate('/properties');
      return;
    }

    navigate(`/compare?ids=${remainingIds.join(',')}`);
  };

  if (loading) return <Loading fullScreen />;

  if (properties.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🏠</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            No Properties to Compare
          </h2>
          <Link to="/properties" className="btn-primary mt-4 inline-block">
            Browse Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <button
              onClick={() => navigate('/properties')}
              className="flex items-center text-gray-600 hover:text-primary-600 mb-4 transition-colors"
            >
              <FiArrowLeft className="mr-2" />
              Back to Properties
            </button>
            <h1 className="text-3xl font-bold text-gray-900">
              Compare Properties
            </h1>
            <p className="text-gray-600 mt-2">
              Side-by-side comparison of {properties.length} properties
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-primary-50 to-blue-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 w-48 sticky left-0 bg-gradient-to-r from-primary-50 to-blue-50">
                    Feature
                  </th>
                  {properties.map((property, index) => (
                    <th key={property.id} className="px-6 py-4 text-center border-l border-gray-200 min-w-[300px]">
                      <div className="relative">
                        <button
                          onClick={() => removeProperty(property.id)}
                          className="absolute -top-2 -right-2 p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                          title="Remove from comparison"
                        >
                          <FiX className="text-xl" />
                        </button>
                        <div className="text-xs text-gray-500 mb-1">Property {index + 1}</div>
                        <Link
                          to={`/properties/${property.id}`}
                          className="text-primary-600 hover:text-primary-700 hover:underline font-semibold"
                        >
                          View Details →
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                
                {/* Images */}
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-white">
                    Image
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <Link to={`/properties/${property.id}`}>
                        <div className="w-full h-48 bg-gray-200 rounded-lg overflow-hidden group">
                          {property.image ? (
                            <img
                              src={property.image}
                              alt={property.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <FiHome className="text-4xl text-gray-400" />
                            </div>
                          )}
                        </div>
                      </Link>
                    </td>
                  ))}
                </tr>

                {/* Title */}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-gray-50">
                    Title
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <Link
                        to={`/properties/${property.id}`}
                        className="text-gray-900 hover:text-primary-600 font-medium transition-colors"
                      >
                        {property.title}
                      </Link>
                    </td>
                  ))}
                </tr>

                {/* Price */}
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-white">
                    Price
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <span className="text-2xl font-bold text-primary-600">
                        {formatPrice(property.price)}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Price per sqft */}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-gray-50">
                    Price per sqft
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <span className="text-lg font-semibold text-gray-700">
                        ₹{property.pricePerSqft?.toLocaleString() || 'N/A'}/sqft
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Configuration */}
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-white">
                    Configuration
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium inline-block">
                        {property.configuration}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Property Type */}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-gray-50">
                    Property Type
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200 capitalize text-gray-600">
                      {property.propertyType}
                    </td>
                  ))}
                </tr>

                {/* Area */}
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-white">
                    Carpet Area
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <span className="text-lg font-semibold text-gray-700">
                        {property.area?.value} {property.area?.unit}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Location */}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-gray-50">
                    Location
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <div className="flex items-start text-gray-600">
                        <FiMapPin className="mt-1 mr-2 flex-shrink-0 text-primary-600" />
                        <div>
                          <p className="font-medium text-gray-900">
                            {property.location?.locality}
                          </p>
                          <p className="text-sm">{property.location?.city}, {property.location?.state}</p>
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Furnishing */}
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-white">
                    Furnishing Status
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <span className="capitalize text-gray-600 font-medium">
                        {property.furnishingStatus}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Possession */}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-gray-50">
                    Possession Date
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <div className="flex items-center text-gray-600">
                        <FiCalendar className="mr-2 text-primary-600" />
                        <span>{new Date(property.possessionDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}</span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Amenities */}
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-700 align-top sticky left-0 bg-white">
                    Amenities
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <ul className="space-y-2">
                        {property.amenities && property.amenities.length > 0 ? (
                          <>
                            {property.amenities.slice(0, 6).map((amenity, index) => (
                              <li key={index} className="flex items-center text-sm text-gray-600">
                                <FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
                                <span>{amenity}</span>
                              </li>
                            ))}
                            {property.amenities.length > 6 && (
                              <li className="text-sm text-primary-600 font-medium">
                                +{property.amenities.length - 6} more amenities
                              </li>
                            )}
                          </>
                        ) : (
                          <li className="text-sm text-gray-500">No amenities listed</li>
                        )}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Seller */}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-700 sticky left-0 bg-gray-50">
                    Listed By
                  </td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-4 border-l border-gray-200">
                      <div className="text-gray-600">
                        <p className="font-semibold text-gray-900">{property.seller?.name}</p>
                        {property.seller?.companyName && (
                          <p className="text-sm text-gray-600 mt-1">{property.seller.companyName}</p>
                        )}
                        <p className="text-sm text-gray-500 mt-1">{property.seller?.phone}</p>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Actions */}
                <tr>
                  <td className="px-6 py-6 font-medium text-gray-700 sticky left-0 bg-white"></td>
                  {properties.map((property) => (
                    <td key={property.id} className="px-6 py-6 border-l border-gray-200">
                      <div className="space-y-3">
                        <Link
                          to={`/properties/${property.id}`}
                          className="btn-primary block text-center w-full"
                        >
                          View Full Details
                        </Link>
                        <button
                          onClick={() => removeProperty(property.id)}
                          className="btn-secondary block text-center w-full"
                        >
                          Remove from Compare
                        </button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Add More Properties */}
        {properties.length < 3 && (
          <div className="mt-8 text-center p-6 bg-blue-50 rounded-xl border-2 border-blue-200">
            <p className="text-blue-900 font-medium mb-3">
              You can add one more property to compare (max 3)
            </p>
            <Link
              to="/properties"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold"
            >
              + Browse Properties to Add
            </Link>
          </div>
        )}

        {/* Comparison Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <FiCheckCircle className="text-2xl text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Best Value</h3>
            <p className="text-sm text-gray-600">
              Compare price per sqft to find the best value for money
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <FiMapPin className="text-2xl text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
            <p className="text-sm text-gray-600">
              Consider proximity to your workplace and essential amenities
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <FiHome className="text-2xl text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Amenities</h3>
            <p className="text-sm text-gray-600">
              Check which property offers the most amenities for your lifestyle
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCompare;