import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Filter, Search } from 'lucide-react';
import useAppStore from '../stores/useAppStore';
import StatueCard from './StatueCard';
import { useGeolocation } from '../hooks/useGeolocation';

const MapExplorer = () => {
  const { 
    nearbyStatues, 
    userLocation, 
    locationPermission,
    setSelectedStatue, 
    setCurrentView 
  } = useAppStore();
  
  const { requestLocation, isLoading: locationLoading } = useGeolocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredStatues = nearbyStatues.filter(statue => {
    const matchesSearch = statue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         statue.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'premium' && statue.isPremium) ||
                         (filterType === 'recent' && isRecent(statue.placementTimestamp));
    
    return matchesSearch && matchesFilter;
  });

  const isRecent = (timestamp) => {
    const now = new Date();
    const created = new Date(timestamp);
    const diffHours = (now - created) / (1000 * 60 * 60);
    return diffHours <= 24;
  };

  const handleStatueClick = (statue) => {
    setSelectedStatue(statue);
    setCurrentView('ar');
  };

  if (locationPermission === 'denied') {
    return (
      <div className="p-6 text-center">
        <div className="max-w-md mx-auto">
          <div className="bg-surface rounded-xl p-6 mb-4">
            <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-text-primary mb-2">
              Location Access Required
            </h2>
            <p className="text-text-secondary mb-4">
              To discover AR statues near you, we need access to your location.
            </p>
            <button
              onClick={requestLocation}
              className="w-full bg-primary hover:bg-primary/90 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Enable Location
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Search and Filter Header */}
      <div className="bg-surface border-b border-surface/50 p-4">
        <div className="max-w-2xl mx-auto space-y-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search statues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-bg border border-surface rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex space-x-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'recent', label: 'Recent' },
              { id: 'premium', label: 'Premium' },
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setFilterType(filter.id)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  filterType === filter.id
                    ? 'bg-primary text-white'
                    : 'bg-bg text-text-secondary hover:text-text-primary'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Location Status */}
          {userLocation && (
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Navigation className="w-4 h-4" />
              <span>
                Showing statues near {userLocation.latitude.toFixed(4)}, {userLocation.longitude.toFixed(4)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="bg-gradient-to-br from-accent/10 to-primary/10 h-48 flex items-center justify-center border-b border-surface/50">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-accent mx-auto mb-2" />
          <p className="text-text-secondary">Interactive map coming soon</p>
          <p className="text-xs text-text-secondary mt-1">
            {filteredStatues.length} statues nearby
          </p>
        </div>
      </div>

      {/* Statues List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-2xl mx-auto">
          {locationLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-text-secondary">Finding nearby statues...</p>
            </div>
          ) : filteredStatues.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredStatues.map(statue => (
                <StatueCard
                  key={statue.id}
                  statue={statue}
                  onClick={() => handleStatueClick(statue)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="bg-surface rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  No statues found
                </h3>
                <p className="text-text-secondary mb-4">
                  {searchTerm || filterType !== 'all' 
                    ? 'Try adjusting your search or filters'
                    : 'Be the first to create an AR statue in this area!'
                  }
                </p>
                <button
                  onClick={() => setCurrentView('create')}
                  className="bg-primary hover:bg-primary/90 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  Create First Statue
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapExplorer;