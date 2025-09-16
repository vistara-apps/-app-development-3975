import React, { useState } from 'react';
import { Upload, MapPin, Eye, EyeOff, Star, Clock } from 'lucide-react';
import useAppStore from '../stores/useAppStore';
import { useGeolocation } from '../hooks/useGeolocation';
import { usePaymentContext } from '../hooks/usePaymentContext';

const UploadForm = () => {
  const { userLocation, addStatue, setCurrentView } = useAppStore();
  const { requestLocation } = useGeolocation();
  const { createSession } = usePaymentContext();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    modelFile: null,
    visibility: 'public',
    isPremium: false,
    duration: '7', // days
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPremiumUpgrade, setShowPremiumUpgrade] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'model/gltf-binary' || file.name.endsWith('.glb'))) {
      setFormData(prev => ({
        ...prev,
        modelFile: file
      }));
    } else {
      alert('Please upload a GLB file');
    }
  };

  const handlePremiumUpgrade = async () => {
    try {
      await createSession();
      setFormData(prev => ({ ...prev, isPremium: true }));
      setShowPremiumUpgrade(false);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (!userLocation) {
      alert('Location access required to place statue');
      requestLocation();
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate file upload and processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      const newStatue = {
        name: formData.name,
        description: formData.description,
        latitude: userLocation.latitude + (Math.random() - 0.5) * 0.01,
        longitude: userLocation.longitude + (Math.random() - 0.5) * 0.01,
        modelUrl: formData.modelFile ? URL.createObjectURL(formData.modelFile) : null,
        thumbnailUrl: null,
        placementTimestamp: new Date().toISOString(),
        expiryTimestamp: new Date(Date.now() + parseInt(formData.duration) * 24 * 60 * 60 * 1000).toISOString(),
        visibility: formData.visibility,
        isPremium: formData.isPremium,
        creatorId: 'current-user',
        interactions: [],
        views: 0,
        likes: 0,
      };

      addStatue(newStatue);
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        modelFile: null,
        visibility: 'public',
        isPremium: false,
        duration: '7',
      });

      alert('Statue created successfully!');
      setCurrentView('map');
    } catch (error) {
      console.error('Failed to create statue:', error);
      alert('Failed to create statue. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="max-w-md mx-auto">
        <div className="bg-surface rounded-xl p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">
            Create AR Statue
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Statue Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Give your statue a name"
                className="w-full px-3 py-2 bg-bg border border-surface rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your statue and its significance"
                rows="3"
                className="w-full px-3 py-2 bg-bg border border-surface rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary resize-none"
                required
              />
            </div>

            {/* 3D Model Upload */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                3D Model (GLB format)
              </label>
              <div className="border-2 border-dashed border-surface rounded-lg p-6 text-center">
                <input
                  type="file"
                  accept=".glb"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="model-upload"
                />
                <label
                  htmlFor="model-upload"
                  className="cursor-pointer flex flex-col items-center space-y-2"
                >
                  <Upload className="w-8 h-8 text-text-secondary" />
                  <span className="text-sm text-text-secondary">
                    {formData.modelFile ? formData.modelFile.name : 'Click to upload GLB file'}
                  </span>
                </label>
              </div>
              <p className="text-xs text-text-secondary mt-1">
                Optional: Upload your 3D model or use default statue
              </p>
            </div>

            {/* Visibility Settings */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Visibility
              </label>
              <div className="space-y-2">
                {[
                  { value: 'public', label: 'Public', icon: Eye, desc: 'Anyone can discover' },
                  { value: 'unlisted', label: 'Unlisted', icon: EyeOff, desc: 'Only via direct link' },
                ].map(option => (
                  <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="visibility"
                      value={option.value}
                      checked={formData.visibility === option.value}
                      onChange={handleInputChange}
                      className="text-primary focus:ring-primary"
                    />
                    <option.icon className="w-4 h-4 text-text-secondary" />
                    <div>
                      <span className="text-text-primary">{option.label}</span>
                      <p className="text-xs text-text-secondary">{option.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Display Duration
              </label>
              <select
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-bg border border-surface rounded-lg text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="1">1 day</option>
                <option value="7">7 days</option>
                <option value="30">30 days</option>
                <option value="365">1 year</option>
              </select>
            </div>

            {/* Premium Features */}
            <div className="bg-bg rounded-lg p-4 border border-surface">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-accent" />
                  <span className="font-medium text-text-primary">Premium Features</span>
                </div>
                {!formData.isPremium && (
                  <button
                    type="button"
                    onClick={() => setShowPremiumUpgrade(true)}
                    className="text-accent hover:text-accent/80 text-sm font-medium"
                  >
                    Upgrade
                  </button>
                )}
              </div>
              
              <div className="space-y-2 text-sm text-text-secondary">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${formData.isPremium ? 'bg-accent' : 'bg-surface'}`} />
                  <span>Advanced animations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${formData.isPremium ? 'bg-accent' : 'bg-surface'}`} />
                  <span>Boosted visibility</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${formData.isPremium ? 'bg-accent' : 'bg-surface'}`} />
                  <span>Analytics dashboard</span>
                </div>
              </div>
            </div>

            {/* Location Status */}
            {userLocation ? (
              <div className="flex items-center space-x-2 text-sm text-accent">
                <MapPin className="w-4 h-4" />
                <span>Location set: {userLocation.latitude.toFixed(4)}, {userLocation.longitude.toFixed(4)}</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <MapPin className="w-4 h-4" />
                <span>Location required</span>
                <button
                  type="button"
                  onClick={requestLocation}
                  className="text-primary hover:text-primary/80"
                >
                  Enable
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !userLocation}
              className="w-full bg-primary hover:bg-primary/90 disabled:bg-surface disabled:text-text-secondary text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4" />
                  <span>Create Statue</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Premium Upgrade Modal */}
        {showPremiumUpgrade && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface rounded-xl p-6 max-w-sm w-full">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Upgrade to Premium
              </h3>
              <p className="text-text-secondary mb-6">
                Unlock advanced features for your statue with a one-time payment.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowPremiumUpgrade(false)}
                  className="flex-1 bg-bg hover:bg-surface text-text-primary py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePremiumUpgrade}
                  className="flex-1 bg-accent hover:bg-accent/90 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  Pay $0.001
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadForm;