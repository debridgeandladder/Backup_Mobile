import { useCallback, useState } from 'react';

interface LocationAvailabilityState {
  location: string;
  available: boolean;
}

export const useLocationAvailability = (initialLocation: string = 'Accra') => {
  const [state, setState] = useState<LocationAvailabilityState>({
    location: initialLocation,
    available: true,
  });

  const setLocation = useCallback((location: string) => {
    setState(prev => ({ ...prev, location }));
  }, []);

  const setAvailable = useCallback((available: boolean) => {
    setState(prev => ({ ...prev, available }));
  }, []);

  const toggleAvailability = useCallback(() => {
    setState(prev => ({ ...prev, available: !prev.available }));
  }, []);

  const updateLocationAndAvailability = useCallback((location: string, available: boolean) => {
    setState({ location, available });
  }, []);

  return {
    location: state.location,
    available: state.available,
    setLocation,
    setAvailable,
    toggleAvailability,
    updateLocationAndAvailability,
  };
}; 