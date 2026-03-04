import React from 'react';
import { FiMapPin, FiExternalLink } from 'react-icons/fi';

const SimpleMap = ({ address, city, locality }) => {
  const fullAddress = `${locality}, ${city}`;
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <FiMapPin className="mr-2 text-primary-600" />
        Location
      </h3>
      <div
        className="rounded-lg overflow-hidden mb-4 border-2 border-gray-200"
        style={{ height: '400px' }}
      >
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          src={mapUrl}
          allowFullScreen
          title="Property Location"
          loading="lazy"
        />
      </div>
      <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg mb-4">
        <div className="flex items-start">
          <FiMapPin className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
          <div>
            <p className="text-gray-900 font-semibold text-lg">{locality}</p>
            <p className="text-gray-600">{city}</p>
            {address && (
              <p className="text-gray-500 text-sm mt-1">{address}</p>
            )}
          </div>
        </div>
      </div>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary w-full text-center flex items-center justify-center"
      >
        <FiExternalLink className="mr-2" />
        Open in Google Maps
      </a>
    </div>
  );
};

export default SimpleMap;