import React, { useState } from 'react';
import { View, Text } from 'react-native';
import tw from '@/libs/twrnc';
import { Button } from '@/components';
import { useThemeStrs } from '@/store/theme-store';
import { useUserStore } from '@/store';
import { UserRole } from '@/modules/auth/types';
import { useUpdateSTSStateMutation } from '../hooks/sts-hooks';
import { STSState, LocationValidationError } from '../types/sts';
import { usePromptOverlayStore } from '@/store';
import { RatingsCard } from '@/modules/ratings/components';
import { useLead } from '@/modules/service-requests/hooks';
import {
  checkLocationPermissions,
  getCurrentLocationWithAccuracy,
  validateProximity,
  openLocationSettings,
} from '@/libs/location';
import {
  LOCATION_VALIDATION_ERRORS,
  ONSITE_DISTANCE_THRESHOLD_KM
} from '@/consts/sts';
import { Location as LocationType } from '@/modules/service-requests/types/request';

interface STSMessageProps {
  leadId: string;
  stsData: any; // TODO: Use proper type
}

export const STSMessage = ({ leadId, stsData }: STSMessageProps) => {
  const { theme } = useThemeStrs();
  const currentUser = useUserStore((state) => state.profile);
  const updateSTSMutation = useUpdateSTSStateMutation();
  const Alert = usePromptOverlayStore((state) => state.show);

  const { data: lead } = useLead(leadId, true);
  const [isValidatingLocation, setIsValidatingLocation] = useState(false);
  if (!stsData || stsData.current_state === STSState.COMPLETED) return null;

  const isServiceProvider = currentUser?.role === UserRole.SERVICE_PROVIDER;

  /**
   * Validates user location before marking job as "Arrived/On-site"
   * Only applies to service providers and INITIATED state
   */
  const validateAndProceed = async () => {
    // Only validate for service providers marking arrival
    if (isServiceProvider && stsData.current_state === STSState.INITIATED) {
      setIsValidatingLocation(true);

      try {
        // Step 1: Check if lead has valid location
        if (!lead?.location?.latitude || !lead?.location?.longitude) {
          Alert(
            'Location Required',
            LOCATION_VALIDATION_ERRORS.MISSING_LEAD_LOCATION,
            [{ text: 'OK', style: 'default' }]
          );
          setIsValidatingLocation(false);
          return;
        }

        const targetLocation: LocationType = lead.location;

        // Step 2: Check location permissions
        const hasPermission = await checkLocationPermissions();
        if (!hasPermission) {
          Alert(
            'Location Permission Required',
            LOCATION_VALIDATION_ERRORS.PERMISSION_DENIED,
            [
              {
                text: 'Cancel',
                style: 'cancel',
                onPress: () => setIsValidatingLocation(false)
              },
              {
                text: 'Open Settings',
                style: 'primary',
                onPress: () => {
                  openLocationSettings(Alert);
                  setIsValidatingLocation(false);
                }
              }
            ],
            'info'
          );
          return;
        }

        // Step 3: Get current location with high accuracy
        const currentLocation = await getCurrentLocationWithAccuracy();

        if (!currentLocation) {
          Alert(
            'Location Unavailable',
            LOCATION_VALIDATION_ERRORS.LOCATION_UNAVAILABLE,
            [
              {
                text: 'Cancel',
                style: 'cancel',
                onPress: () => setIsValidatingLocation(false)
              },
              {
                text: 'Retry',
                style: 'primary',
                onPress: validateAndProceed
              }
            ],
            'info'
          );
          return;
        }

        // Step 4: Calculate and validate distance
        const validation = validateProximity(
          currentLocation.latitude,
          currentLocation.longitude,
          targetLocation.latitude,
          targetLocation.longitude,
          ONSITE_DISTANCE_THRESHOLD_KM
        );

        if (!validation.isValid) {
          Alert(
            'Too Far from Job Location',
            `${LOCATION_VALIDATION_ERRORS.TOO_FAR}\n\nDistance: ${validation.distanceKm}km`,
            [
              {
                text: 'Cancel',
                style: 'cancel',
                onPress: () => setIsValidatingLocation(false)
              },
              {
                text: 'Retry Location',
                style: 'primary',
                onPress: validateAndProceed
              }
            ],

            'error'
          );
          return;
        }

        // Step 5: All checks passed - proceed with status update
        updateSTSMutation.mutate({
          leadId,
          data: { state: STSState.ONSITE }
        });
      } catch (error) {
        console.error('[STSMessage] Location validation error:', error);
        Alert(
          'Error',
          'An unexpected error occurred while validating your location.',
          [{ text: 'OK', style: 'default' }]
        );
      } finally {
        setIsValidatingLocation(false);
      }
    } else {
      // For service users or other states, proceed directly
      updateSTSMutation.mutate({
        leadId,
        data: { state: STSState.ONSITE }
      });
    }
  };

  let message = '';
  let yesAction: () => void | Promise<void> = validateAndProceed;
  let showNoButton = true;

  if (stsData.current_state === STSState.INITIATED) {
    message = isServiceProvider
      ? 'Have you arrived at the location?'
      : 'Has the provider arrived?';
    yesAction = validateAndProceed;
  } else if (stsData.current_state === STSState.ONSITE) {
    message = 'Let us know when the job is complete.';
    yesAction = () => {
      Alert(
        'Confirm Job Completion',
        'Are you sure the job has been completed?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Confirm',
            style: 'primary',
            onPress: () => {
              updateSTSMutation.mutate({
                leadId,
                data: { state: STSState.COMPLETED }
              })
            }
          }
        ],
        'info'
      );
    };
    showNoButton = false;
  }

  if (!message) return null;

  const yesText = stsData.current_state === STSState.ONSITE ? "Job Completed" : "Yes";
  const isYesButtonLoading = isValidatingLocation || updateSTSMutation.isPending;
  return (
    <View style={tw`my-12 rounded-xl`}>
      <RatingsCard
        visible={Boolean(lead && stsData.current_state === STSState.COMPLETED)}
        provider_id={lead?.awarded_provider_id!}
        lead_id={leadId}
        onClose={() => { }}
      />
      <Text style={tw`text-center text-paragraph-${theme} mb-3`}>
        {message}
      </Text>
      <View style={tw`flex-row gap-3 justify-center`}>

        {showNoButton && (
          <Button
            text="No"
            onPress={() => { }}
            style={tw`flex-1`}
            type={"primary"}
            small
          />
        )}
        <Button
          text={yesText}
          onPress={yesAction}
          style={tw`flex-1`}
          type={"primary"}
          small
          loading={isYesButtonLoading}
          disabled={isYesButtonLoading}
        />
      </View>
    </View>
  );
};
