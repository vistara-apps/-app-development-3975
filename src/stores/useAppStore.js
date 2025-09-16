import { create } from 'zustand';

const useAppStore = create((set, get) => ({
  // User state
  user: null,
  isAuthenticated: false,
  
  // Location state
  userLocation: null,
  locationPermission: null,
  
  // Statues state
  statues: [],
  selectedStatue: null,
  nearbyStatues: [],
  
  // UI state
  currentView: 'map', // 'map', 'create', 'ar', 'profile'
  isLoading: false,
  error: null,
  
  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  setUserLocation: (location) => {
    set({ userLocation: location });
    get().findNearbyStatues();
  },
  
  setLocationPermission: (permission) => set({ locationPermission: permission }),
  
  addStatue: (statue) => set((state) => ({ 
    statues: [...state.statues, { ...statue, id: Date.now() }] 
  })),
  
  setSelectedStatue: (statue) => set({ selectedStatue: statue }),
  
  findNearbyStatues: () => {
    const { userLocation, statues } = get();
    if (!userLocation) return;
    
    const nearby = statues.filter(statue => {
      const distance = calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        statue.latitude,
        statue.longitude
      );
      return distance <= 5; // 5km radius
    });
    
    set({ nearbyStatues: nearby });
  },
  
  setCurrentView: (view) => set({ currentView: view }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  // Interaction actions
  addInteraction: (statueId, interaction) => set((state) => ({
    statues: state.statues.map(statue => 
      statue.id === statueId 
        ? { 
            ...statue, 
            interactions: [...(statue.interactions || []), { 
              ...interaction, 
              id: Date.now(),
              timestamp: new Date().toISOString()
            }]
          }
        : statue
    )
  })),
}));

// Helper function to calculate distance between two coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const d = R * c; // Distance in kilometers
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI/180);
}

export default useAppStore;