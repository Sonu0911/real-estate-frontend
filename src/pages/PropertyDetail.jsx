import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getPropertyById, clearCurrentProperty } from '../redux/slices/propertySlice';
import { FiMapPin, FiCalendar, FiHome, FiHeart, FiPhone, FiArrowLeft } from 'react-icons/fi';
import Loading from '../components/common/Loading';
import ReviewList from '../components/reviews/ReviewList';
import AddReview from '../components/reviews/AddReview';
import { toast } from 'react-toastify';
import SimpleMap from '../components/maps/SimpleMap';

const PropertyDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentProperty: property, loading } = useSelector((state) => state.properties);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [selectedImage, setSelectedImage] = useState(0);
  const [refreshReviews, setRefreshReviews] = useState(0);

  useEffect(() => {
    dispatch(getPropertyById(id));
    return () => {
      dispatch(clearCurrentProperty());
    };
  }, [dispatch, id]);

  const formatPrice = (price) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
    return `₹${(price / 100000).toFixed(2)} Lac`;
  };

  const handleBookAppointment = () => {
    if (!isAuthenticated) {
      toast.info('Please login to book an appointment');
      navigate('/login');
      return;
    }
    toast.success('Appointment feature coming soon!');
  };

  const handleAddToFavorites = () => {
    if (!isAuthenticated) {
      toast.info('Please login to add favorites');
      navigate('/login');
      return;
    }
    toast.success('Added to favorites!');
  };

  if (loading) return <Loading fullScreen />;
  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Property not found</h2>
          <Link to="/properties" className="text-primary-600 hover:underline">Back to Properties</Link>
        </div>
      </div>
    );
  }

  const images = property.media?.images || [];
  const amenities = property.amenities || [];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('/properties')} className="mb-6 flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
          <FiArrowLeft />
          <span>Back to Properties</span>
        </button>

        {/* Main Grid - Images, Details, Seller */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="relative h-96 bg-gray-200">
                {images.length > 0 ? (
                  <img src={images[selectedImage]} alt={property.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FiHome className="text-6xl text-gray-400" />
                  </div>
                )}
                {property.isPremium && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-4 py-2 rounded-full font-semibold">⭐ Premium</div>
                )}
              </div>
              {images.length > 1 && (
                <div className="p-4 flex space-x-2 overflow-x-auto">
                  {images.map((img, index) => (
                    <button key={index} onClick={() => setSelectedImage(index)} className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${selectedImage === index ? 'border-primary-500' : 'border-gray-200'}`}>
                      <img src={img} alt={`Thumb ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                  <div className="flex items-center text-gray-600">
                    <FiMapPin className="mr-2" />
                    <span>{property.location?.locality}, {property.location?.city}</span>
                  </div>
                </div>
                <button onClick={handleAddToFavorites} className="p-3 rounded-full bg-gray-100 hover:bg-red-50 hover:text-red-500 transition-all">
                  <FiHeart className="text-2xl" />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Price</p>
                  <p className="text-2xl font-bold text-primary-600">{formatPrice(property.price)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Config</p>
                  <p className="text-lg font-semibold">{property.configuration}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Area</p>
                  <p className="text-lg font-semibold">{property.area?.value} {property.area?.unit}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Type</p>
                  <p className="text-lg font-semibold capitalize">{property.propertyType}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3">Description</h3>
                <p className="text-gray-700">{property.description}</p>
              </div>

              {amenities.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-3">Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {amenities.map((amenity, index) => (
                      <span key={index} className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm">{amenity}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Listed By</h3>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl font-semibold">{property.seller?.name?.charAt(0).toUpperCase()}</span>
                  </div>
                  <div>
                    <p className="font-semibold">{property.seller?.name}</p>
                    {property.seller?.companyName && <p className="text-sm text-gray-600">{property.seller?.companyName}</p>}
                  </div>
                </div>
                <button onClick={handleBookAppointment} className="w-full btn-primary mb-3">
                  <FiCalendar className="inline mr-2" />Book Appointment
                </button>
                <a href={`tel:${property.seller?.phone}`} className="block w-full btn-secondary text-center">
                  <FiPhone className="inline mr-2" />Call Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Map - Full Width Below Grid */}
        <div className="mt-8">
          <SimpleMap
            address={property.location?.address}
            city={property.location?.city}
            locality={property.location?.locality}
          />
        </div>

        {/* Reviews - Below Map */}
        <div className="mt-12">
          <AddReview propertyId={id} onReviewAdded={() => setRefreshReviews(prev => prev + 1)} />
          <ReviewList propertyId={id} key={refreshReviews} />
        </div>

      </div>
    </div>
  );
};

export default PropertyDetail;