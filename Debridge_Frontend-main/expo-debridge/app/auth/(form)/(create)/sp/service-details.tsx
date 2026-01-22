import { Button } from '@/components';
import TextInputField from '@/components/input';
import SelectInput from '@/components/select-input';
import { useFormSubmit } from '@/hooks/useFormSubmit';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { z } from 'zod';

const serviceDetailsSchema = z.object({
  bio: z.string().min(10, 'Service bio required'),
  services: z.array(z.string()).min(1, 'Add at least one service'),
  tags: z.array(z.string()).min(1, 'Add at least one tag'),
});

export type ServiceDetailsForm = z.infer<typeof serviceDetailsSchema>;

export default function ServiceDetailsScreen() {
  const router = useRouter();
  const { control, onSubmit } = useFormSubmit<ServiceDetailsForm>({
    schema: serviceDetailsSchema,
    onValid: () => router.replace('/auth/phone-verification'),
  });

  return (
    <AuthLayout centered>
      <View style={tw`items-center w-full`}>
        <AuthHeader
          title="Service Details"
          subtitle="Tell us about your services and expertise."
          centered
        />
        <View style={tw`w-full mt-6 gap-4`}> 
          <TextInputField
            name="bio"
            label="Service Bio"
            control={control}
            placeholder="Describe your service experience and expertise"
            multiline
            numberOfLines={4}
            style={tw`min-h-24`}
          />
          <SelectInput
            name="services"
            label="Services"
            control={control}
            options={[]}
            placeholder="Select or enter services"
            multiselect
            search
          />
          <SelectInput
            name="tags"
            label="Service Tags"
            control={control}
            options={[]}
            placeholder="Select or enter tags"
            multiselect
            search
          />
        </View>
        <Button
          text="Next"
          pill
          style={tw`w-full mt-8`}
          onPress={onSubmit}
        />
      </View>
    </AuthLayout>
  );
} 