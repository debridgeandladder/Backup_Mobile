import { Button, TextInputField } from '@/components';
import SelectInput from '@/components/select-input';
import useFormSubmit from '@/hooks/useFormSubmit';
import { showToast } from '@/libs';
import { AuthHeader } from '@/modules/auth/components';
import { ServiceProvider } from '@/modules/auth/types';
import { useAllServiceTags, useProviderServiceTags, useSetProviderTags } from '@/modules/profile/hooks/useServiceTags';
import { useUpdateServiceProvider } from '@/modules/profile/hooks/useProfile';
import { useLoadingOverlay, usePromptOverlay, usePromptOverlayStore, useUserStore } from '@/store';
import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import tw from 'twrnc';
import { z } from 'zod';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';
import { PAGES } from '@/consts/pages';
import { goBackOrGoHome } from '@/utils';

const editProviderDetailsSchema = z.object({
  bio: z.string().max(500, 'Bio too long'),
  occupation: z.string().min(1, 'Please select an occupation'),
});

export default function EditProviderDetailsScreen() {
  const Alert = usePromptOverlay();
  const Loading = useLoadingOverlay();
  const profile = useUserStore((s) => s.profile) as ServiceProvider;
  const { data: serviceTags } = useAllServiceTags();
  const updateServiceProvider = useUpdateServiceProvider();
  const setProviderTags = useSetProviderTags();

  const { data: sTag } = useProviderServiceTags(profile?.id || "");
  const occupationOptions = serviceTags?.map(tag => ({
    label: tag.name,
    value: tag.id,
  })) || [];

  const { data: publicSPprofile, isPending: isPendingPublicSPprofile } = usePublicProviderQuery(profile?.id || "");


  const handleProceed = async (data: { bio: string; occupation: string }) => {

    try {
      Loading.show('Updating details', 'Saving Changes');

      // Update bio
      if (data.bio !== profile?.bio) {
        const updateResult = await updateServiceProvider.mutateAsync({ bio: data.bio });
      }

      // Update occupation if changed
      const currentTagId = sTag?.at(0)?.id;
      if (data.occupation !== currentTagId) {
        await setProviderTags.mutateAsync([data.occupation]);
      }

       Loading.hide();
       showToast({ text1: 'Success', text2: 'Provider details updated successfully' });
       goBackOrGoHome();
    } catch (err) {
      Loading.hide();
      Alert.show('Failed to update details', 'Error');
    }
  }


  const {
    control,
    onSubmit,
    isLoading: formIsLoading,
  } = useFormSubmit({
    schema: editProviderDetailsSchema,
    onValid: handleProceed,
    defaultErrMsg: 'Please fill in all fields',
    defaultValues: {
      bio: publicSPprofile?.bio,
      occupation: sTag?.at(0)?.id,
    }
  });

  return (
    <View style={tw`flex-1 py-4`}>
      <AuthHeader
        title="Edit Provider Details"
        subtitle="Update your bio and occupation"
      />

      <View style={tw`gap-4 mt-6`}>

        <SelectInput
          name="occupation"
          control={control}
          label="Occupation"
          placeholder="Select your occupation"
          options={occupationOptions}
        />


        <TextInputField
          name="bio"
          control={control}
          label="Bio"
          placeholder="Tell customers about yourself"
          multiline
          numberOfLines={4}
          style={tw`min-h-[200px]`}
        />
        <Button
          disabled={formIsLoading}
          pill
          type="primary"
          text="Save Changes"
          onPress={onSubmit}
          style={tw`mx-10`}
          loading={formIsLoading}
        />
      </View>
    </View>
  );
}
