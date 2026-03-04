import React from 'react';
import PropertyCard from './PropertyCard';
import Loading from '../common/Loading';

const PropertyGrid = ({ properties, loading, onFavorite, favorites = [] }) => {
  if (loading) {
    return <Loading />;
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🏠</div>
        <h3 className="text-2xl font-semibold text-gray-800 mb-2">
          No Properties Found
        </h3>
        <p className="text-gray-600">
          Try adjusting your filters to see more results
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard
          key={property._id}
          property={property}
          onFavorite={onFavorite}
          isFavorite={favorites.includes(property._id)}
        />
      ))}
    </div>
  );
};

export default PropertyGrid;