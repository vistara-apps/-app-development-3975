import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { User, MapPin, Star, Calendar, Settings, Trophy } from 'lucide-react';
import useAppStore from '../stores/useAppStore';
import StatueCard from './StatueCard';

const UserProfile = () => {
  const { statues, setSelectedStatue, setCurrentView } = useAppStore();
  const [activeTab, setActiveTab] = useState('created');

  // Mock user data - in real app this would come from authentication
  const userStatues = statues.filter(statue => statue.creatorId === 'current-user');
  const userStats = {
    totalStatues: userStatues.length,
    totalViews: userStatues.reduce((sum, statue) => sum + (statue.views || 0), 0),
    totalLikes: userStatues.reduce((sum, statue) => sum + (statue.likes || 0), 0),
    joinDate: '2024-01-15',
  };

  const handleStatueClick = (statue) => {
    setSelectedStatue(statue);
    setCurrentView('ar');
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-accent/20 to-primary/20 p-6">
        <div className="max-w-2xl mx-auto">
          {/* Wallet Connection */}
          <div className="flex justify-center mb-6">
            <ConnectButton />
          </div>

          {/* Profile Info */}
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-text-primary mb-2">Creator Profile</h1>
            <p className="text-text-secondary">Digital sculptor & AR artist</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">{userStats.totalStatues}</div>
              <div className="text-sm text-text-secondary">Statues</div>
            </div>
            <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-accent">{userStats.totalViews}</div>
              <div className="text-sm text-text-secondary">Views</div>
            </div>
            <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-red-400">{userStats.totalLikes}</div>
              <div className="text-sm text-text-secondary">Likes</div>
            </div>
            <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-4 text-center">
              <Calendar className="w-6 h-6 text-text-secondary mx-auto mb-1" />
              <div className="text-xs text-text-secondary">
                Since {new Date(userStats.joinDate).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="bg-surface border-b border-surface/50">
        <div className="max-w-2xl mx-auto px-6">
          <div className="flex space-x-8">
            {[
              { id: 'created', label: 'Created', count: userStatues.length },
              { id: 'achievements', label: 'Achievements', count: 3 },
              { id: 'settings', label: 'Settings' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                <span className="font-medium">{tab.label}</span>
                {tab.count !== undefined && (
                  <span className="ml-2 bg-surface text-text-secondary px-2 py-1 rounded-full text-xs">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          {activeTab === 'created' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary">Your Statues</h2>
                <button
                  onClick={() => setCurrentView('create')}
                  className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  Create New
                </button>
              </div>

              {userStatues.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {userStatues.map(statue => (
                    <StatueCard
                      key={statue.id}
                      statue={statue}
                      onClick={() => handleStatueClick(statue)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="bg-surface rounded-xl p-8">
                    <MapPin className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      No Statues Yet
                    </h3>
                    <p className="text-text-secondary mb-6">
                      Start creating your first AR statue to share with the world
                    </p>
                    <button
                      onClick={() => setCurrentView('create')}
                      className="bg-primary hover:bg-primary/90 text-white py-2 px-6 rounded-lg transition-colors"
                    >
                      Create First Statue
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'achievements' && (
            <div>
              <h2 className="text-lg font-semibold text-text-primary mb-6">Achievements</h2>
              
              <div className="space-y-4">
                {[
                  {
                    id: 'first-statue',
                    name: 'First Sculpture',
                    description: 'Created your first AR statue',
                    icon: Trophy,
                    unlocked: userStatues.length > 0,
                    progress: userStatues.length > 0 ? 100 : 0,
                  },
                  {
                    id: 'popular-creator',
                    name: 'Popular Creator',
                    description: 'Received 100+ total views',
                    icon: Star,
                    unlocked: userStats.totalViews >= 100,
                    progress: Math.min((userStats.totalViews / 100) * 100, 100),
                  },
                  {
                    id: 'prolific-artist',
                    name: 'Prolific Artist',
                    description: 'Created 10 statues',
                    icon: MapPin,
                    unlocked: userStatues.length >= 10,
                    progress: Math.min((userStatues.length / 10) * 100, 100),
                  },
                ].map(achievement => (
                  <div
                    key={achievement.id}
                    className={`bg-surface rounded-lg p-4 ${
                      achievement.unlocked ? 'border border-accent/30' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-full ${
                        achievement.unlocked ? 'bg-accent/20 text-accent' : 'bg-surface text-text-secondary'
                      }`}>
                        <achievement.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-medium ${
                          achievement.unlocked ? 'text-text-primary' : 'text-text-secondary'
                        }`}>
                          {achievement.name}
                        </h3>
                        <p className="text-text-secondary text-sm">{achievement.description}</p>
                        
                        {!achievement.unlocked && (
                          <div className="mt-2">
                            <div className="bg-bg rounded-full h-2 overflow-hidden">
                              <div 
                                className="bg-accent h-full transition-all duration-300"
                                style={{ width: `${achievement.progress}%` }}
                              />
                            </div>
                            <p className="text-xs text-text-secondary mt-1">
                              {Math.round(achievement.progress)}% complete
                            </p>
                          </div>
                        )}
                      </div>
                      {achievement.unlocked && (
                        <div className="text-accent font-medium text-sm">Unlocked</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h2 className="text-lg font-semibold text-text-primary mb-6">Settings</h2>
              
              <div className="space-y-6">
                <div className="bg-surface rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <Settings className="w-5 h-5 text-text-secondary" />
                    <h3 className="font-medium text-text-primary">Privacy & Visibility</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between">
                      <span className="text-text-primary">Make profile discoverable</span>
                      <input type="checkbox" defaultChecked className="text-primary" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-text-primary">Show creation statistics</span>
                      <input type="checkbox" defaultChecked className="text-primary" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-text-primary">Allow direct messages</span>
                      <input type="checkbox" className="text-primary" />
                    </label>
                  </div>
                </div>

                <div className="bg-surface rounded-lg p-4">
                  <h3 className="font-medium text-text-primary mb-4">Notifications</h3>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between">
                      <span className="text-text-primary">New interactions on statues</span>
                      <input type="checkbox" defaultChecked className="text-primary" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-text-primary">Achievement unlocked</span>
                      <input type="checkbox" defaultChecked className="text-primary" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-text-primary">Weekly digest</span>
                      <input type="checkbox" className="text-primary" />
                    </label>
                  </div>
                </div>

                <div className="bg-surface rounded-lg p-4">
                  <h3 className="font-medium text-text-primary mb-4">Danger Zone</h3>
                  
                  <div className="space-y-3">
                    <button className="w-full text-left text-text-secondary hover:text-text-primary py-2 px-3 rounded border border-surface hover:border-text-secondary transition-colors">
                      Export my data
                    </button>
                    <button className="w-full text-left text-red-400 hover:text-red-300 py-2 px-3 rounded border border-red-400/30 hover:border-red-400 transition-colors">
                      Delete all statues
                    </button>
                    <button className="w-full text-left text-red-400 hover:text-red-300 py-2 px-3 rounded border border-red-400/30 hover:border-red-400 transition-colors">
                      Delete account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;