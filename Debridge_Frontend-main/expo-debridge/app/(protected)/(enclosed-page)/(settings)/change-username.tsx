import { Button, TextInputField } from '@/components';
import useFormSubmit from '@/hooks/useFormSubmit';
import { showToast } from '@/libs';
import { AuthHeader } from '@/modules/auth/components';
import { useUpdateServiceProvider } from '@/modules/profile/hooks/useProfile';
import { useLoadingOverlay, usePromptOverlayStore, useUserStore } from '@/store';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import tw from 'twrnc';
import { z } from 'zod';
import { goBackOrGoHome } from '@/utils';

const changeUsernameSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(20, 'Username too long'),
});

export default function ChangeUsernameScreen() {
  const Alert = usePromptOverlayStore();
  const Loading = useLoadingOverlay();
  const updateServiceProvider = useUpdateServiceProvider();
  const profile = useUserStore((s) => s.profile);

  const handleProceed = async (data: { username: string }) => {
    Alert.show(
      'Confirm Change',
      'Are you sure you want to change your username?',
      [
        { text: 'Cancel' },
        {
          text: 'Yes',
          onPress: async () => {
            try {
              Loading.show('Updating username', 'Changing Username');
              await updateServiceProvider.mutateAsync({ full_name: data.username });
               Loading.hide();
               showToast({ text1: 'Success', text2: 'Username changed successfully' });
               goBackOrGoHome();
            } catch (err) {
              Loading.hide();
              Alert.show('Failed to change username', 'Error');
            }
          },
        },
      ]
    );
  };

  const {
    control,
    onSubmit,
    isLoading: formIsLoading,
  } = useFormSubmit({
    schema: changeUsernameSchema,
    onValid: handleProceed,
    defaultErrMsg: 'Please enter a valid username',
    defaultValues: {
      username: profile?.full_name || '',
    },
  });

  return (
    <View style={tw`flex-1`}>
      <AuthHeader
        title="Change Username"
        subtitle="Enter your new username"
      />

      <View style={tw`gap-4 mt-6`}>
        <TextInputField
          name="username"
          control={control}
          label="Enter new username"
          placeholder="Enter your new username"
          autoCapitalize="none"
        />

        <Button
          disabled={formIsLoading}
          pill
          type="primary"
          text="Change Username"
          onPress={onSubmit}
          style={tw`mx-10`}
          loading={formIsLoading}
        />
      </View>
    </View>
  );
}
