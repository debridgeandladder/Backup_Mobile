import { ENDPOINTS } from '@/consts/endpoints';
import { useLocationStore } from '@/store/location-store';
import { usePromptOverlayStore } from '@/store/prompt-overlay-store';
import { useUserStore } from '@/store/user-store';
import { useQuery } from '@tanstack/react-query';
import * as IntentLauncher from 'expo-intent-launcher';
import { openSettings } from 'expo-linking';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import { createQuitAppWithPrompt } from './app-utils';
import api from './axios';
import { SETTINGS_KEYS, useSettingsStore } from '@/store';
import {
  EARTH_RADIUS_KM,
  LOCATION_FETCH_TIMEOUT,
  ONSITE_DISTANCE_THRESHOLD_KM
} from '@/consts/sts';

// Constants
const UPDATE_LOCATION_INTERVAL = 60000; // 1 minute
const ENABLE_LOCATION_MESSAGE = 'GPS is disabled';
const ALLOW_PERMISSION_MESSAGE = "Your must allow location in order to use the app";
const EXIT_TO_REALLOW_PERMISSION_MESSAGE = "Please accept the location permission to use the app";

type PermissionStatus = 'undetermined' | 'granted' | 'denied';

const PermissionStatus = {
    undetermined: 'undetermined' as PermissionStatus,
    granted: 'granted' as PermissionStatus,
    denied: 'denied' as PermissionStatus,
};

// Location permission utilities
export const checkLocationPermissions = async (): Promise<boolean> => {
    //console.log('[LocationUtils] Checking location permissions...');
    try {
        // Check if location services are enabled
        const isLocationEnabled = await Location.hasServicesEnabledAsync();
        //console.log('[LocationUtils] Location services enabled:', isLocationEnabled);

        if (!isLocationEnabled) {
            //console.info('[LocationUtils] Location services are disabled.');
            throw new Error(ENABLE_LOCATION_MESSAGE);
        }

        // Check permissions
        const { status } = await Location.getForegroundPermissionsAsync();
        //console.log('[LocationUtils] Foreground permission status:', status);

        if (status === PermissionStatus.granted) {
            //console.log('[LocationUtils] Location permission already granted.');
            return true;
        }

        // Request permissions if not granted
        const { status: requestStatus } = await Location.requestForegroundPermissionsAsync();
        //console.log('[LocationUtils] Requested permission status:', requestStatus);

        if (requestStatus !== PermissionStatus.granted) {
            //console.warn('[LocationUtils] Location permission not granted after request.');
            throw new Error(ALLOW_PERMISSION_MESSAGE, { cause: requestStatus });
        }

        //console.log('[LocationUtils] Location permission granted after request.');
        return true;
    } catch (error) {
        //console.error('[LocationUtils] Error checking location permissions:', error);
        return false;
    }
};

// Location tracking functions
export const getCurrentLocation = async (): Promise<{
    latitude: number;
    longitude: number;
    address?: Location.LocationGeocodedAddress;
} | null> => {
    //console.log('[LocationUtils] Getting current location...');
    try {
        const position = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.High,
            timeInterval: UPDATE_LOCATION_INTERVAL,
            distanceInterval: 10,
            mayShowUserSettingsDialog: true
        });
        const { latitude, longitude } = position.coords;
        //console.log('[LocationUtils] Current position:', { latitude, longitude });

        const decodedLocation = await Location.reverseGeocodeAsync({
            longitude,
            latitude,
        });
        //console.log('[LocationUtils] Reverse geocoded address:', decodedLocation);

        return {
            latitude,
            longitude,
            address: decodedLocation.length > 0 ? decodedLocation[0] : undefined
        };
    } catch (error) {
        //console.error("[LocationUtils] GET LOCATION ERROR", error);
        return null;
    }
};

// Provider location update function
export const updateProviderLocation = async (
    providerId: string,
    latitude: number,
    longitude: number
): Promise<void> => {
    //console.log('[LocationUtils] Updating provider location:', { providerId, latitude, longitude });
    try {
        await api.put(ENDPOINTS.updateProviderLocation(providerId), {
            latitude,
            longitude,
        });
        //console.log('[LocationUtils] Provider location updated successfully');
    } catch (error) {
        //console.error('[LocationUtils] Error updating provider location:', error);
    }
};

// Location settings functions
export const openLocationSettingsForApp = async (showPrompt?: (title: string, message: string, buttons: any[]) => void): Promise<void> => {
    //console.log('[LocationUtils] Opening app location settings...');
    try {
        await openSettings();
        //console.log('[LocationUtils] App settings opened.');
    } catch (error) {
        //console.error('[LocationUtils] Error opening permission settings:', error);
        if (showPrompt) {
            showPrompt('Error', 'Unable to open settings.', [{ text: 'OK', style: 'default' }]);
        } else {
            Alert.alert('Error', 'Unable to open settings.');
        }
    }
};

export const openLocationSettings = async (showPrompt?: (title: string, message: string, buttons: any[]) => void): Promise<void> => {
    //console.log('[LocationUtils] Opening device location settings...');
    try {
        if (Platform.OS === 'android') {
            //console.log('[LocationUtils] Using IntentLauncher for Android location settings.');
            IntentLauncher.startActivityAsync(
                IntentLauncher.ActivityAction.LOCATION_SOURCE_SETTINGS,
            );
        } else {
            //console.log('[LocationUtils] Using Linking for iOS location settings.');
            Linking.openURL('App-Prefs:root=Privacy&path=LOCATION');
        }
    } catch (error) {
        //console.error('[LocationUtils] Error opening settings:', error);
        if (showPrompt) {
            showPrompt('Error', 'Unable to open settings. Please enable GPS manually.', [{ text: 'OK', style: 'default' }]);
        }
    }
};

export const useUpdateLocation = () => {
    const [canTrackLocation, setCanTrackLocation] = useState(false);
    const settings = useSettingsStore(s => s.settings)
    const shouldTrackLocation = settings[SETTINGS_KEYS.LOCATION]

    const setLocationData = useLocationStore(s => s.setLocationData);
    const setLocationStoreEnabled = useLocationStore(s => s.setEnabled);
    const { show: showPrompt, hide: hidePrompt } = usePromptOverlayStore();
    const { profile } = useUserStore();
    const quitApp = createQuitAppWithPrompt();



    // Check location permissions
    const checkPermissions = async () => {
        //console.log('[useUpdateLocation] Checking permissions...');
        try {
            const hasPermission = await checkLocationPermissions();

            if (hasPermission) {
                //console.log('[useUpdateLocation] Permission granted, can track location.');
                setCanTrackLocation(true);
                hidePrompt();
                return;
            }

            setCanTrackLocation(false);

            //console.log('[useUpdateLocation] Showing permission prompt overlay.');
            showPrompt(
                'Location Required',
                'Location access is required to use this app. Please enable location services or quit the app.',
                [
                    {
                        text: 'Enable Location',
                        onPress: () => {
                            //console.log('[useUpdateLocation] User chose to enable location.');
                            openLocationSettings(showPrompt);
                            checkPermissions();
                        },
                        style: 'primary'
                    },
                    {
                        text: 'Quit App',
                        onPress: () => {
                            //console.log('[useUpdateLocation] User chose to quit app.');
                            quitApp.quit();
                        },
                        style: 'destructive'
                    }
                ]
            );
        } catch (error) {
            //console.error('[useUpdateLocation] Error checking permissions:', error);
        }
    };

    // TanStack Query for fetching current location
    const locationQuery = useQuery({
        queryKey: ['currentLocation'],
        queryFn: async () => {
            try {
                //console.log('[useUpdateLocation] Fetching current location...');
                const location = await getCurrentLocation();

                if (!location) {
                    throw new Error('No location data returned');
                }

                return location;
            } catch (e) {
                checkPermissions();
                throw e
            }
        },
        enabled: shouldTrackLocation,
        refetchInterval: UPDATE_LOCATION_INTERVAL,
        retry: 200,

    });

    useEffect(() => {
        if (!locationQuery.data) return;
        const { latitude, longitude, address } = locationQuery.data;
        setLocationData(latitude, longitude, address);
    }, [locationQuery.data])

    /*
            //console.log('[useUpdateLocation] LOCATION UPDATED', { latitude, longitude, address });

            // Update provider location if user is a service provider
            if (profile?.role === USER_ROLES.SERVICE_PROVIDER && profile?.id) {
                //console.log('[useUpdateLocation] User is service provider, updating provider location...');
                try {
                    await updateProviderLocation(profile.id, latitude, longitude);
                } catch (error) {
                    //console.error('[useUpdateLocation] Error updating provider location:', error);
                }
            } else {
                //console.log('[useUpdateLocation] User is not a service provider or missing id.');
            }
        }
        */
    // Initial permission check
    useEffect(() => {
        //console.log('[useUpdateLocation] Initial permission check useEffect.');
        checkPermissions();
    }, []);

    // Handle location query state
    useEffect(() => {
        //console.log('[useUpdateLocation] useEffect: shouldTrackLocation =', shouldTrackLocation);

        setLocationStoreEnabled(shouldTrackLocation)
        if (shouldTrackLocation && locationQuery.status === 'error') {
            locationQuery.refetch();
        }
    }, [shouldTrackLocation]);


    return {
        shouldTrackLocation,
        checkPermissions,
        getCurrentLocation,
        updateProviderLocation,
        // Expose query state for advanced usage
        locationQuery,
        isLoadingLocation: locationQuery.isLoading,
        isLocationError: locationQuery.isError,
        locationError: locationQuery.error,
    };
};

// Location query keys for React Query
export const LOCATION_QUERY_KEYS = {
    reverseGeocode: (longitude: number, latitude: number) => ["location", "reverseGeocode", longitude, latitude],
};

// Reverse geocode query function
const reverseGeocodeLocation = async (longitude: number, latitude: number): Promise<string> => {
    //console.log('[LocationUtils] Reverse geocoding location:', { longitude, latitude });
    try {

        const decodedLocation = await Location.reverseGeocodeAsync({
            longitude,
            latitude,
        });

        if (decodedLocation.length > 0) {
            const address = decodedLocation[0];
            // Create a formatted address string
            const addressParts = [
                address.city,
                address.region,
                address.country
            ].filter(Boolean);

            const formattedAddress = addressParts.join(', ');
            //console.log('[LocationUtils] Reverse geocoded address:', formattedAddress);
            return formattedAddress;
        }
        throw new Error("Nothing returned for reverseGeocodeAsync")
        //return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    } catch (error) {
        //console.error('[LocationUtils] Error reverse geocoding:', error);
        return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    }
};

// React Query hook for reverse geocoding
export const useReverseGeocodeQuery = (longitude: number, latitude: number) => {
    return useQuery({
        queryKey: LOCATION_QUERY_KEYS.reverseGeocode(longitude, latitude),
        queryFn: () => reverseGeocodeLocation(longitude, latitude),
        enabled: !!(longitude && latitude),
        staleTime: 1000 * 60 * 30, // 30 minutes - addresses don't change often
        gcTime: 1000 * 60 * 60 * 24, // 1 day cache time
    });
};

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param lat1 Latitude of first point
 * @param lon1 Longitude of first point
 * @param lat2 Latitude of second point
 * @param lon2 Longitude of second point
 * @returns Distance in kilometers
 */
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const toRad = (value: number) => (value * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_KM * c;
};

/**
 * Validate if current location is within acceptable distance of target location
 * @param currentLat Current latitude
 * @param currentLon Current longitude
 * @param targetLat Target latitude
 * @param targetLon Target longitude
 * @param thresholdKm Distance threshold in kilometers (default from const)
 * @returns Object with isValid flag and distance in km
 */
export const validateProximity = (
  currentLat: number,
  currentLon: number,
  targetLat: number,
  targetLon: number,
  thresholdKm?: number
): { isValid: boolean; distanceKm: number } => {
  const distance = calculateDistance(currentLat, currentLon, targetLat, targetLon);
  const threshold = thresholdKm ?? ONSITE_DISTANCE_THRESHOLD_KM;

  return {
    isValid: distance <= threshold,
    distanceKm: Number(distance.toFixed(2)),
  };
};

/**
 * Get current location with high accuracy and timeout
 * @returns Promise resolving to location object or null
 */
export const getCurrentLocationWithAccuracy = async (): Promise<{
  latitude: number;
  longitude: number;
  accuracy?: number;
} | null> => {
  try {
    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error('Location fetch timeout')), LOCATION_FETCH_TIMEOUT);
    });

    const locationPromise = Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
      mayShowUserSettingsDialog: false,
    });

    const position = await Promise.race([locationPromise, timeoutPromise]);
    const { latitude, longitude, accuracy } = position.coords;

    return { latitude, longitude, accuracy };
  } catch (error) {
    console.error('[LocationUtils] Error fetching location:', error);
    return null;
  }
};

// Export constants and utilities for use in components
export { ALLOW_PERMISSION_MESSAGE, ENABLE_LOCATION_MESSAGE, UPDATE_LOCATION_INTERVAL };



