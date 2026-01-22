import { Button } from '@/components';
import TextInputField from '@/components/input';
import SelectInput from '@/components/select-input';
import { useFormSubmit } from '@/hooks/useFormSubmit';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout, AuthStepsProgress } from '@/modules/auth/components';
import { AuthService } from '@/modules/auth/services';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { ServiceBioForm, serviceBioSchema } from '@/modules/auth/types';
import { useAllServiceTags } from '@/modules/profile/hooks/useServiceTags';
import { ServiceTag } from '@/modules/profile/types/profile';
import { usePromptOverlayStore } from '@/store';
import { useLoadingOverlay } from '@/store/loading-overlay-store';
import { useThemeStr } from '@/store/theme-store';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';


export default function ServiceBioScreen() {
  const setNewUserInfo = useAuthStore(s => s.setNewUserInfo);
  const setServiceProviderInfo = useAuthStore(s => s.setServiceProviderInfo);
  const newUserInfo = useAuthStore(s => s.newUserInfo);
  const serviceProviderInfo = useAuthStore(s => s.serviceProviderInfo);

  const { showLoading, hideLoading } = useLoadingOverlay();
  const Alert = usePromptOverlayStore();

  const { data: serviceTags = [] as ServiceTag[], isLoading: loadingTags } = useAllServiceTags(true);
  
  const tagOptions = React.useMemo(() => 
    serviceTags.map(tag => ({
      value: tag.id,
      label: tag.name,
      display: tag.name
    })), 
    [serviceTags]
  );

  const { control, onSubmit, formState: { isLoading } } = useFormSubmit<ServiceBioForm>({
    schema: serviceBioSchema,
    defaultValues: { 
      bio: serviceProviderInfo?.bio || '',
      service_tag_id: serviceProviderInfo?.service_tag_id || ''
    },
    onValid: async (data) => {
      try {
        showLoading('Setting things up..', 'Creating your Account');
        
        // Update local state with the selected service tag
        const updatedInfo = {
          ...serviceProviderInfo,
          bio: data.bio,
          service_tag_id: data.service_tag_id,
        };
        
        // Update local state
        setServiceProviderInfo(updatedInfo as any);

        // Prepare signup data
        const signupData = {
          full_name: newUserInfo.full_name!,
          email: newUserInfo.email!,
          password: newUserInfo.password || '',
          phone_number: newUserInfo.phone_number,
          bio: data.bio,
          profile_image_url: newUserInfo.profile_image_url,
          service_tag_id: data.service_tag_id
        };

        const authServiceResponse = await AuthService.signupEmailServiceProvider(
          signupData as any, 
          setNewUserInfo
        );

        if (!authServiceResponse) throw new Error('Failed to create account, Invalid Response');

        router.push('/auth/email-verification');
      } catch (error) {
        Alert.show(
          'Error!',
          'Failed to create provider account',
          [{ text: 'Ok' }],
          'error'
        );
      } finally {
        hideLoading();
      }
    },
    defaultErrMsg: 'Invalid service bio!'
  });

  const theme = useThemeStr();
  return (
    <AuthLayout >
      <AuthStepsProgress />
      <AuthHeader centered
        title="Service Bio"
        subtitle="Tell us about your service experience and expertise."
      />
      <View style={tw`flex-1 w-full mt-6 gap-4`}>
         <SelectInput
          label='Service Category'
            name="service_tag_id"
            control={control}
            placeholder="Select your service category"
            options={tagOptions}
          />
        <TextInputField
          name="bio"
          control={control}
          label="Service Bio"
          placeholder="Describe your service experience and expertise"
          numberOfLines={8}
          style={tw`h-40`}
          multiline
        />
       
         
        
        <Button
          pill
          text="Continue"
          type={theme === 'dark' ? 'normal' : 'primary'}
          style={tw`mx-10 mt-8`}
          onPress={onSubmit}
          loading={isLoading}
        />
      </View>
    </AuthLayout>
  );
}
