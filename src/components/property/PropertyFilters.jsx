import React, { useState } from "react";
import { FiSearch, FiFilter, FiX } from "react-icons/fi";
import {
  PROPERTY_CONFIGURATIONS,
  PROPERTY_TYPES,
  CITIES,
  PRICE_RANGES,
} from "../../utils/constants";

const PropertyFilters = ({ filters = {}, onFilterChange, onClearFilters }) => {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const handleChange = (name, value) => {
    onFilterChange({ ...filters, [name]: value });
  };

  const FilterContent = () => (
    <div className="space-y-4">
      {/* Search */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Search
        </label>
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleChange("search", e.target.value)}
            placeholder="Search by title, location..."
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* City */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          City
        </label>
        <select
          value={filters.city}
          onChange={(e) => handleChange("city", e.target.value)}
          className="input-field"
        >
          <option value="">All Cities</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Configuration */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Configuration
        </label>
        <select
          value={filters.configuration}
          onChange={(e) => handleChange("configuration", e.target.value)}
          className="input-field"
        >
          <option value="">All Configurations</option>
          {PROPERTY_CONFIGURATIONS.map((config) => (
            <option key={config} value={config}>
              {config}
            </option>
          ))}
        </select>
      </div>

      {/* Property Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Property Type
        </label>
        <select
          value={filters.propertyType}
          onChange={(e) => handleChange("propertyType", e.target.value)}
          className="input-field"
        >
          <option value="">All Types</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Price Range
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <input
              type="number"
              value={filters.minPrice}
              onChange={(e) => handleChange("minPrice", e.target.value)}
              placeholder="Min Price"
              className="input-field"
            />
          </div>
          <div>
            <input
              type="number"
              value={filters.maxPrice}
              onChange={(e) => handleChange("maxPrice", e.target.value)}
              placeholder="Max Price"
              className="input-field"
            />
          </div>
        </div>

        {/* Quick Price Filters */}
        <div className="mt-3 flex flex-wrap gap-2">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.label}
              onClick={() => {
                handleChange("minPrice", range.min);
                handleChange("maxPrice", range.max);
              }}
              className="px-3 py-1 text-xs bg-gray-100 hover:bg-primary-100 hover:text-primary-700 rounded-full transition-all"
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={onClearFilters}
        className="w-full btn-secondary flex items-center justify-center space-x-2"
      >
        <FiX />
        <span>Clear All Filters</span>
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden lg:block sticky top-20">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center">
              <FiFilter className="mr-2" />
              Filters
            </h3>
          </div>
          <FilterContent />
        </div>
      </div>

      {/* Mobile Filter Button */}
      <div className="lg:hidden fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowMobileFilters(true)}
          className="bg-primary-600 text-white p-4 rounded-full shadow-lg hover:bg-primary-700 transition-all"
        >
          <FiFilter className="text-xl" />
        </button>
      </div>

      {/* Mobile Filter Modal */}
      {showMobileFilters && (
        <div className="lg:hidden fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowMobileFilters(false)}
          />

          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl animate-slideInRight">
            <div className="p-6 h-full overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-800">Filters</h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FiX className="text-2xl" />
                </button>
              </div>

              <FilterContent />

              <button
                onClick={() => setShowMobileFilters(false)}
                className="mt-6 w-full btn-primary"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PropertyFilters;
