import { useState, useEffect } from 'react';
import useAppStore from '../stores/useAppStore';

export const useGeolocation = () => {
  const { setUserLocation, setLocationPermission } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      return;
    }

    setIsLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        };
        setUserLocation(location);
        setLocationPermission('granted');
        setIsLoading(false);
      },
      (error) => {
        setError(error.message);
        setLocationPermission('denied');
        setIsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  useEffect(() => {
    requestLocation();
  }, []);

  return { requestLocation, isLoading, error };
};