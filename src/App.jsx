import React, { useEffect } from 'react';
import AppShell from './components/AppShell';
import MapExplorer from './components/MapExplorer';
import UploadForm from './components/UploadForm';
import ARView from './components/ARView';
import UserProfile from './components/UserProfile';
import useAppStore from './stores/useAppStore';

function App() {
  const { currentView, addStatue } = useAppStore();

  // Initialize with some sample statues
  useEffect(() => {
    const sampleStatues = [
      {
        id: 1,
        name: "The Digital Pioneer",
        description: "A tribute to the early adopters of digital art and virtual reality experiences.",
        latitude: 37.7749,
        longitude: -122.4194,
        modelUrl: null,
        thumbnailUrl: null,
        placementTimestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        expiryTimestamp: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        visibility: 'public',
        isPremium: true,
        creatorId: 'sample-user-1',
        interactions: [
          {
            id: 1,
            type: 'comment',
            content: 'Amazing work! Love the concept.',
            userId: 'user-1',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          }
        ],
        views: 42,
        likes: 8,
        distance: 0.3,
      },
      {
        id: 2,
        name: "Unity Sphere",
        description: "A symbol of global connection and shared digital experiences across communities.",
        latitude: 37.7849,
        longitude: -122.4094,
        modelUrl: null,
        thumbnailUrl: null,
        placementTimestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        expiryTimestamp: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
        visibility: 'public',
        isPremium: false,
        creatorId: 'sample-user-2',
        interactions: [],
        views: 156,
        likes: 23,
        distance: 1.2,
      },
      {
        id: 3,
        name: "Memory Fragment",
        description: "An abstract representation of digital memories preserved in augmented reality.",
        latitude: 37.7649,
        longitude: -122.4294,
        modelUrl: null,
        thumbnailUrl: null,
        placementTimestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        expiryTimestamp: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
        visibility: 'public',
        isPremium: false,
        creatorId: 'sample-user-3',
        interactions: [
          {
            id: 2,
            type: 'comment',
            content: 'Very thought-provoking piece',
            userId: 'user-2',
            timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
          },
          {
            id: 3,
            type: 'comment',
            content: 'The concept of digital memory is fascinating',
            userId: 'user-3',
            timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
          }
        ],
        views: 89,
        likes: 15,
        distance: 2.1,
      },
    ];

    // Add sample statues if none exist
    sampleStatues.forEach(statue => addStatue(statue));
  }, [addStatue]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'map':
        return <MapExplorer />;
      case 'create':
        return <UploadForm />;
      case 'ar':
        return <ARView />;
      case 'profile':
        return <UserProfile />;
      default:
        return <MapExplorer />;
    }
  };

  return (
    <AppShell>
      {renderCurrentView()}
    </AppShell>
  );
}

export default App;