import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Camera, Heart, MessageCircle, Share, ArrowLeft } from 'lucide-react';
import useAppStore from '../stores/useAppStore';

// Simple 3D Statue Component
const StatueModel = ({ position = [0, 0, 0] }) => {
  const meshRef = useRef();

  return (
    <mesh ref={meshRef} position={position}>
      <cylinderGeometry args={[0.3, 0.4, 1.5, 8]} />
      <meshStandardMaterial color="#8B5CF6" />
    </mesh>
  );
};

const ARView = () => {
  const { selectedStatue, setCurrentView, addInteraction } = useAppStore();
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const handleLike = () => {
    setIsLiked(!isLiked);
    if (selectedStatue) {
      addInteraction(selectedStatue.id, {
        type: 'like',
        content: null,
        userId: 'current-user',
      });
    }
  };

  const handleComment = () => {
    if (newComment.trim() && selectedStatue) {
      addInteraction(selectedStatue.id, {
        type: 'comment',
        content: newComment.trim(),
        userId: 'current-user',
      });
      setNewComment('');
    }
  };

  const handleShare = () => {
    if (navigator.share && selectedStatue) {
      navigator.share({
        title: selectedStatue.name,
        text: selectedStatue.description,
        url: window.location.href,
      });
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (!selectedStatue) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="bg-surface rounded-xl p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              No Statue Selected
            </h3>
            <p className="text-text-secondary mb-4">
              Choose a statue from the map to view in AR
            </p>
            <button
              onClick={() => setCurrentView('map')}
              className="bg-primary hover:bg-primary/90 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Explore Statues
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col relative">
      {/* AR Canvas */}
      <div className="flex-1 bg-gradient-to-br from-bg via-surface/20 to-accent/10">
        <Canvas>
          <Suspense fallback={null}>
            <PerspectiveCamera makeDefault position={[0, 1, 3]} />
            <OrbitControls enablePan enableZoom enableRotate />
            
            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            
            {/* Ground plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
              <planeGeometry args={[10, 10]} />
              <meshStandardMaterial color="#1a1a2e" transparent opacity={0.8} />
            </mesh>
            
            {/* Statue */}
            <StatueModel position={[0, 0, 0]} />
          </Suspense>
        </Canvas>
      </div>

      {/* Overlay Controls */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top Bar */}
        <div className="flex items-center justify-between p-4 pointer-events-auto">
          <button
            onClick={() => setCurrentView('map')}
            className="bg-surface/80 backdrop-blur-sm hover:bg-surface text-text-primary p-2 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="bg-surface/80 backdrop-blur-sm rounded-full px-4 py-2">
            <span className="text-text-primary font-medium">AR Mode</span>
          </div>
        </div>

        {/* Bottom Info Panel */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-bg via-bg/95 to-transparent p-6 pointer-events-auto">
          <div className="max-w-2xl mx-auto">
            {/* Statue Info */}
            <div className="bg-surface/90 backdrop-blur-sm rounded-xl p-4 mb-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="text-lg font-semibold text-text-primary">
                    {selectedStatue.name}
                  </h2>
                  <p className="text-text-secondary text-sm">
                    {selectedStatue.description}
                  </p>
                </div>
                {selectedStatue.isPremium && (
                  <span className="bg-accent/20 text-accent px-2 py-1 rounded text-xs font-medium">
                    Premium
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                    isLiked 
                      ? 'bg-red-500/20 text-red-400' 
                      : 'bg-surface hover:bg-surface/70 text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  <span className="text-sm">{(selectedStatue.likes || 0) + (isLiked ? 1 : 0)}</span>
                </button>

                <button
                  onClick={() => setShowComments(!showComments)}
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-surface hover:bg-surface/70 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{selectedStatue.interactions?.length || 0}</span>
                </button>

                <button
                  onClick={handleShare}
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-surface hover:bg-surface/70 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <Share className="w-4 h-4" />
                </button>

                <button className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-surface hover:bg-surface/70 text-text-secondary hover:text-text-primary transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Comments Section */}
            {showComments && (
              <div className="bg-surface/90 backdrop-blur-sm rounded-xl p-4">
                <h3 className="font-medium text-text-primary mb-3">Comments</h3>
                
                {/* Comment Input */}
                <div className="flex space-x-2 mb-4">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1 px-3 py-2 bg-bg border border-surface rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                    onKeyPress={(e) => e.key === 'Enter' && handleComment()}
                  />
                  <button
                    onClick={handleComment}
                    disabled={!newComment.trim()}
                    className="bg-primary hover:bg-primary/90 disabled:bg-surface disabled:text-text-secondary text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Post
                  </button>
                </div>

                {/* Comments List */}
                <div className="space-y-3 max-h-40 overflow-y-auto">
                  {selectedStatue.interactions?.filter(i => i.type === 'comment').map(comment => (
                    <div key={comment.id} className="bg-bg rounded-lg p-3">
                      <p className="text-text-primary text-sm">{comment.content}</p>
                      <p className="text-text-secondary text-xs mt-1">
                        {new Date(comment.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  )) || []}
                  
                  {(!selectedStatue.interactions?.some(i => i.type === 'comment')) && (
                    <p className="text-text-secondary text-sm text-center py-4">
                      No comments yet. Be the first to comment!
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARView;