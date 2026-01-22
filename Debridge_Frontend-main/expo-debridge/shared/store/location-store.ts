import { LocationGeocodedAddress } from "expo-location";
import { create } from "zustand";

interface LocationStore {
  latitude?: number;
  longitude?: number;
  addressString?: string;
  geocodedAddress?: LocationGeocodedAddress;
  isLoading: boolean;
  setLocationData: (latitude: number, longitude: number, geoCoded?: LocationGeocodedAddress) => void,
  isEnabled: boolean
  setEnabled: (isEnabled: boolean) => void
}


const formatLocation = (loc: LocationGeocodedAddress) => {
  const city = loc.city || "";
  // strip "Region", "State", or "City" suffix to make it shorter
  const region = loc.region?.replace(/ (Region|State|City)$/i, "") || "";
  return [city, region].filter(Boolean).join(", ");
};

export const useLocationStore = create<LocationStore>((set, get) => ({
  isLoading: true,
  isEnabled: false,
  setEnabled: (isEnabled: boolean) => set({ isEnabled }),
  setLocationData: (latitude: number, longitude: number, geocodedAddress?: LocationGeocodedAddress) => set({
    latitude, longitude,
    addressString: geocodedAddress ? formatLocation(geocodedAddress) : undefined,
    isLoading: false,
    geocodedAddress: geocodedAddress,
  }),
}));


