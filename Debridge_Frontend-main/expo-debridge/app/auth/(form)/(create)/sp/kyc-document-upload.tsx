import { Button } from '@/components';
import ImageUploadSheet from '@/components/image-upload-sheet';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';

export default function DocumentUploadScreen() {
  const router = useRouter();
  const [sheetVisible, setSheetVisible] = useState(false);
  const [documentUrl, setDocumentUrl] = useState<string | null>(null);

  // Handler for when an image is uploaded via ImageUploadSheet
  const handleDocumentUploaded = (result: any) => {
    // result should be a CloudinaryUploadResponse with a 'secure_url'
    if (result?.secure_url) {
      setDocumentUrl(result.secure_url);
    }
  };

  return (
    <AuthLayout centered>
      <View style={tw`items-center w-full`}>
        <AuthHeader
          title="Upload Document"
          subtitle="Please upload a clear image of your ID document."
          centered
        />
        <View style={tw`w-full mt-6 items-center`}>
          {documentUrl ? (
            <Image source={{ uri: documentUrl }} style={tw`w-64 h-40 rounded-xl mb-4`} resizeMode="cover" />
          ) : (
            <View style={tw`w-64 h-40 rounded-xl bg-gray-200 items-center justify-center mb-4`}>
              <Text style={tw`text-gray-500`}>No document uploaded</Text>
            </View>
          )}
          <Button
            text={documentUrl ? 'Recapture Document' : 'Capture Document'}
            pill
            style={tw`w-full mb-4`}
            onPress={() => setSheetVisible(true)}
          />
        </View>
        <Button
          text="Next"
          pill
          style={tw`w-full mt-4`}
          onPress={() => router.push('/auth/sp/live-image')}
          // Button is disabled if no document is uploaded
          disabled={!documentUrl}
        />
        <ImageUploadSheet
          visible={sheetVisible}
          onClose={() => setSheetVisible(false)}
          onUploaded={handleDocumentUploaded}
          aspectRatio={1.6}
        />
      </View>
    </AuthLayout>
  );
} 