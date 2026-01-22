/**
 * STS (Service Tracking System) Constants
 */

// Distance threshold for "Arrived/On-site" validation (in kilometers)
export const ONSITE_DISTANCE_THRESHOLD_KM = 3;

// Distance calculation precision
export const EARTH_RADIUS_KM = 6371;

// Location fetch timeout (in milliseconds)
export const LOCATION_FETCH_TIMEOUT = 10000;

// Location accuracy requirements
export const REQUIRED_LOCATION_ACCURACY = 100; // meters

// Error messages for location validation
export const LOCATION_VALIDATION_ERRORS = {
  PERMISSION_DENIED: 'Location permission is required to mark arrival.',
  SERVICES_DISABLED: 'Please enable GPS/location services.',
  LOCATION_UNAVAILABLE: 'Unable to fetch your current location. Please try again.',
  TOO_FAR: `You are too far from the job location to mark arrival. Please move within ${ONSITE_DISTANCE_THRESHOLD_KM}km.`,
  MISSING_LEAD_LOCATION: 'Job location information is not available.',
  TIMEOUT: 'Location fetch timed out. Please try again.',
} as const;