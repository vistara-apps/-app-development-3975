import React from 'react';
import { MapPin, Eye, Heart, MessageCircle, Clock } from 'lucide-react';

const StatueCard = ({ statue, variant = 'default', onClick }) => {
  const isCompact = variant === 'compact';

  const formatDistance = (distance) => {
    if (distance < 1) {
      return `${Math.round(distance * 1000)}m`;
    }
    return `${distance.toFixed(1)}km`;
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const created = new Date(timestamp);
    const diffHours = Math.floor((now - created) / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  return (
    <div
      onClick={onClick}
      className={`bg-surface rounded-lg shadow-card transition-all cursor-pointer hover:shadow-modal hover:scale-[1.02] ${
        isCompact ? 'p-3' : 'p-4'
      }`}
    >
      {/* Thumbnail */}
      <div className={`bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center ${
        isCompact ? 'h-20 mb-2' : 'h-32 mb-3'
      }`}>
        {statue.thumbnailUrl ? (
          <img 
            src={statue.thumbnailUrl} 
            alt={statue.name}
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <div className="text-accent text-2xl">🗿</div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <h3 className={`font-semibold text-text-primary line-clamp-1 ${
            isCompact ? 'text-sm' : 'text-base'
          }`}>
            {statue.name}
          </h3>
          {statue.isPremium && (
            <span className="bg-accent/20 text-accent px-2 py-1 rounded text-xs font-medium">
              Premium
            </span>
          )}
        </div>

        {!isCompact && (
          <p className="text-text-secondary text-sm line-clamp-2">
            {statue.description}
          </p>
        )}

        {/* Metadata */}
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <div className="flex items-center space-x-1">
            <MapPin className="w-3 h-3" />
            <span>{statue.distance ? formatDistance(statue.distance) : '0.5km'}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{formatTimeAgo(statue.placementTimestamp)}</span>
          </div>
        </div>

        {/* Interaction Stats */}
        <div className="flex items-center space-x-4 text-xs text-text-secondary pt-1">
          <div className="flex items-center space-x-1">
            <Eye className="w-3 h-3" />
            <span>{statue.views || 0}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Heart className="w-3 h-3" />
            <span>{statue.likes || 0}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MessageCircle className="w-3 h-3" />
            <span>{statue.interactions?.length || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatueCard;