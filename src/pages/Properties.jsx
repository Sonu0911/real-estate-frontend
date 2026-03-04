import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllProperties, setFilters, clearFilters } from '../redux/slices/propertySlice';
import PropertyFilters from '../components/property/PropertyFilters';
import PropertyCard from '../components/property/PropertyCard';
import Loading from '../components/common/Loading';
import { FiGrid, FiList } from 'react-icons/fi';
import { toast } from 'react-toastify';


const Properties = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
const { properties = [], loading, pagination = {}, filters } = useSelector((state) => state.properties);

  const [favorites, setFavorites] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState([]);

  useEffect(() => {
    dispatch(getAllProperties());
  }, [dispatch, filters]);

  const handleFavoriteToggle = (propertyId) => {
    setFavorites((prev) => {
      if (prev.includes(propertyId)) {
        toast.info('Removed from favorites');
        return prev.filter((id) => id !== propertyId);
      } else {
        toast.success('Added to favorites');
        return [...prev, propertyId];
      }
    });
  };

  const handleCompareToggle = (propertyId) => {
    setSelectedForCompare((prev) => {
      if (prev.includes(propertyId)) {
        return prev.filter((id) => id !== propertyId);
      }
      if (prev.length >= 3) {
        toast.warning('You can compare maximum 3 properties');
        return prev;
      }
      toast.success('Property added to comparison');
      return [...prev, propertyId];
    });
  };

  const handleCompare = () => {
    if (selectedForCompare.length < 2) {
      toast.error('Please select at least 2 properties to compare');
      return;
    }
    navigate(`/compare?ids=${selectedForCompare.join(',')}`);
  };

  const cancelCompareMode = () => {
    setCompareMode(false);
    setSelectedForCompare([]);
  };

  const handlePageChange = (newPage) => {
    dispatch(setFilters({ page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterChange = (newFilters) => {
    dispatch(setFilters({ ...newFilters, page: 1 }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  if (loading && properties.length === 0) {
    return <Loading fullScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Explore Properties
            </h1>
            <p className="text-gray-600 mt-2">
              {pagination?.total || 0} properties found

            </p>
          </div>

          {/* Compare Mode Toggle */}
          <div className="flex items-center space-x-3">
            {!compareMode ? (
              <button
                onClick={() => setCompareMode(true)}
                className="btn-secondary hidden md:flex items-center"
              >
                <FiList className="mr-2" />
                Compare Properties
              </button>
            ) : (
              <>
                <button
                  onClick={cancelCompareMode}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                {selectedForCompare.length >= 2 && (
                  <button
                    onClick={handleCompare}
                    className="btn-primary"
                  >
                    Compare ({selectedForCompare.length})
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Compare Mode Banner */}
        {compareMode && (
          <div className="mb-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-blue-900">
                  Compare Mode Active
                </h3>
                <p className="text-sm text-blue-700">
                  Select 2-3 properties to compare. {selectedForCompare.length} selected.
                </p>
              </div>
              {selectedForCompare.length >= 2 && (
                <button
                  onClick={handleCompare}
                  className="btn-primary"
                >
                  Compare Now
                </button>
              )}
            </div>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Filters Sidebar (Desktop) */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-20">
          <PropertyFilters
  filters={filters}
  onFilterChange={handleFilterChange}
  onClearFilters={handleClearFilters}
/>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="flex justify-center py-20">
                <Loading />
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🏠</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  No Properties Found
                </h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters to see more results
                </p>
                <button
                  onClick={handleClearFilters}
                  className="btn-primary"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                {/* Properties Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                  {properties.map((property) => (
                    <PropertyCard
                      key={property._id}
                      property={property}
                      isFavorite={favorites.includes(property._id)}
                      onFavoriteToggle={handleFavoriteToggle}
                      isCompareMode={compareMode}
                      isSelected={selectedForCompare.includes(property._id)}
                      onCompareToggle={handleCompareToggle}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {pagination?.pages > 1 && (
                  <div className="flex justify-center items-center space-x-2">
                    <button
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                    >
                      Previous
                    </button>

                    <div className="flex space-x-2">
                      {/* First Page */}
                      {pagination.page > 2 && (
                        <>
                          <button
                            onClick={() => handlePageChange(1)}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                          >
                            1
                          </button>
                          {pagination.page > 3 && (
                            <span className="px-3 py-2 text-gray-500">...</span>
                          )}
                        </>
                      )}

                      {/* Current and Adjacent Pages */}
                      {[...Array(pagination.pages)].map((_, index) => {
                        const pageNum = index + 1;
                        if (
                          pageNum === pagination.page ||
                          pageNum === pagination.page - 1 ||
                          pageNum === pagination.page + 1
                        ) {
                          return (
                            <button
                              key={pageNum}
                              onClick={() => handlePageChange(pageNum)}
                              className={`px-4 py-2 rounded-lg transition-colors ${
                                pageNum === pagination.page
                                  ? 'bg-primary-600 text-white'
                                  : 'border border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        }
                        return null;
                      })}

                      {/* Last Page */}
                      {pagination.page < pagination.pages - 1 && (
                        <>
                          {pagination.page < pagination.pages - 2 && (
                            <span className="px-3 py-2 text-gray-500">...</span>
                          )}
                          <button
                            onClick={() => handlePageChange(pagination.pages)}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                          >
                            {pagination.pages}
                          </button>
                        </>
                      )}
                    </div>

                    <button
                      onClick={() => handlePageChange(pagination.page + 1)}
                      disabled={pagination.page === pagination.pages}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Mobile Filter Button */}
        <button
          onClick={() => setShowMobileFilters(true)}
          className="lg:hidden fixed bottom-6 right-6 bg-primary-600 text-white p-4 rounded-full shadow-lg z-40 hover:bg-primary-700 transition-colors"
        >
          <FiGrid className="text-2xl" />
        </button>

        {/* Mobile Filters Modal */}
        {showMobileFilters && (
          <div className="lg:hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setShowMobileFilters(false)}
            />
            <div className="relative bg-white w-full sm:max-w-lg sm:rounded-t-2xl max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Filters</h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <div className="p-4">
                <PropertyFilters
                  onFilterChange={(newFilters) => {
                    handleFilterChange(newFilters);
                    setShowMobileFilters(false);
                  }}
                  onClearFilters={() => {
                    handleClearFilters();
                    setShowMobileFilters(false);
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;