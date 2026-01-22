import { Button } from '@/components';
import DobInput from '@/components/dob-input';
import TextInputField from '@/components/input';
import SelectInput from '@/components/select-input';
import { useFormSubmit } from '@/hooks/useFormSubmit';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { KycDetailsForm, kycDetailsSchema } from '@/modules/auth/types/form-schemas';
import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

const nationalities = [
  'Nigerian', 'Ghanaian', 'Kenyan', 'South African', 'Other',
];

export default function KycDetailsScreen() {
  const router = useRouter();
  const { control, onSubmit, errors } = useFormSubmit<KycDetailsForm>({
    schema: kycDetailsSchema,
    onValid: () => router.push('/auth/sp/kyc-document-upload'),
  });

  return (
    <AuthLayout centered>
      <View style={tw`items-center w-full`}>
        <AuthHeader
          title="Indentity Verification Details"
          subtitle="Please provide your legal details to continue."
          centered
        />
        <View style={tw`w-full mt-6 gap-1`}> 
          <TextInputField
            name="legalName"
            label="Legal Name"
            control={control}
            placeholder="Enter your full legal name"
            autoCapitalize="words"
          />
        <SelectInput
          name="nationality"
          label="Nationality"
          control={control}
          options={nationalities}
          placeholder="Select your nationality"
        />
          <DobInput
            name="dob"
            label="Date of Birth"
            control={control}
          />
          
        </View>
        <Button
          text="Document Upload"
          pill
          type='bordered'
          style={tw`w-full mt-8`}
          onPress={onSubmit}
        />
      </View>
    </AuthLayout>
  );
} 