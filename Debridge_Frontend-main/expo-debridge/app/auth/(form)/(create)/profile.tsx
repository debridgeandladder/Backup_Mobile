import { Button } from '@/components';
import ImageUploadSheet from '@/components/image-upload-sheet';
import TextInputField from '@/components/input';
import PhoneNumberInputField from '@/components/phone-number-input';
import useFormSubmit from '@/hooks/useFormSubmit';
import { AuthHeader, AuthLayout, AuthStepsProgress } from '@/modules/auth/components';
import { DEFAULT_USER } from '@/modules/auth/constants/';
import { AuthService } from '@/modules/auth/services';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { ProfileForm, profileFormSchema } from '@/modules/auth/types/form-schemas';
import { UserRole } from '@/modules/auth/types/user';
import { usePromptOverlayStore } from '@/store';
import { useLoadingOverlay } from '@/store/loading-overlay-store';
import { useThemeStr } from '@/store/theme-store';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Pressable, TouchableOpacity, View } from 'react-native';
import tw from 'twrnc';

const DEMO_PROFILE = { uri: 'https://www.gravatar.com/avatar/?d=mp' };


export default function ProfileScreen() {
  const newUserInfo = useAuthStore(s => s.newUserInfo);
  const setNewUserInfo = useAuthStore(s => s.setNewUserInfo);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [profileImage, setProfileImage] = useState<{ uri: string } | null>(null);

  const isServiceProvider = (newUserInfo.role === UserRole.SERVICE_PROVIDER);
  const Alert = usePromptOverlayStore();
  const { showLoading, hideLoading } = useLoadingOverlay();

  const {
    control,
    onSubmit,
    formState: { isLoading },
  } = useFormSubmit<ProfileForm>({
    schema: profileFormSchema,
    defaultValues: {
      full_name: newUserInfo.full_name || DEFAULT_USER.fullname,
      phone_number: newUserInfo.phone_number || DEFAULT_USER.phone,
    },
    onValid: async (data) => {
      try {
        showLoading('This will only take a moment', 'Creating User Account');
        setNewUserInfo({
          full_name: data.full_name,
          phone_number: data.phone_number,
          profile_image_url: profileImage?.uri,
        });

        if (isServiceProvider) return router.push('/auth/sp/service-bio');

        const authServiceResponse = await AuthService.signupEmailServiceUser({
          full_name: data.full_name,
          email: newUserInfo.email!,
          password: newUserInfo.password || '',
          phone_number: data.phone_number,
          profile_image_url: profileImage?.uri,
        }, setNewUserInfo);

        if (!authServiceResponse) throw new Error('Failed to create account, Invalid Response');
        router.push('/auth/email-verification');
      } catch (error) {
        Alert.show(
          'Error!',
          (error as Error)?.message || 'Failed to create account',
          [{ text: 'Ok' }],
          'error'
        );
      } finally {
        hideLoading();
      }
    },

    defaultErrMsg: 'Invalid profile input!'
  });

  const handleProfileImagePress = () => setSheetVisible(true);
  const theme = useThemeStr()

  return (
    <AuthLayout>
      <AuthStepsProgress />
      <AuthHeader
        centered
        title={`${isServiceProvider ? 'Service' : 'Setup'} Profile`}
      />
      <View style={tw`items-center mb-5 `}>
        <Pressable onPress={handleProfileImagePress}>
          <View style={tw`relative overflow-hidden h-32 w-32 rounded-full`}>
            <Image
              source={profileImage || DEMO_PROFILE}
              style={tw`w-full h-full flex-1 bg-gray-200`}
            />
            <TouchableOpacity
              style={tw`absolute bottom-0 w-full bg-black/50 centered py-1`}
              onPress={handleProfileImagePress}
            >
              <MaterialIcons name="photo-camera" style={tw`mx-auto`} size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </Pressable>
      </View>
      <View style={tw`gap-2 flex-1`}>
        <TextInputField
          name="full_name"
          control={control}
          label="Full Name"
          placeholder="Enter your full name"
        />
        <PhoneNumberInputField
          label="Phone Number"
          name="phone_number"
          control={control}
        />

        <Button
          style={tw`mt-6 mx-8`}
          pill
          type={theme === 'dark' ? 'normal' : 'primary'}
          onPress={onSubmit}
          text='Continue'
          loading={isLoading}
        />
      </View>
      <ImageUploadSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        onUploaded={(upload) => {
          if (upload?.secure_url) {
            setProfileImage({ uri: upload.secure_url });
            setNewUserInfo({ profile_image_url: upload.secure_url });
          }
          setSheetVisible(false);
        }}
      />
    </AuthLayout>
  );
}
