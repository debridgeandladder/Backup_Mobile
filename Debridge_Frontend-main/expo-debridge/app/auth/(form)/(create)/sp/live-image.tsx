import { Button } from '@/components';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { Camera, CameraView } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Image, Text, View } from 'react-native';

export default function LiveImageScreen() {
  const router = useRouter();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [photo, setPhoto] = useState<any>(null);
  const cameraRef = useRef<CameraView>(null);

  React.useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
      console.log('HAS PERMISSION',hasPermission)
    })();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current) {
      const result = await cameraRef.current.takePictureAsync({

      });
      setPhoto(result);
    }
  };
  return (
    <AuthLayout centered>
      <View style={tw`items-center w-full`}>
        <AuthHeader
          title="Live Image Capture"
          subtitle="Take a live photo of yourself for verification."
          centered
        />

    {(hasPermission === null)?
        <View style={tw`flex-1 items-center justify-center`}><Text>Requesting camera permission...</Text></View>
   :(hasPermission === false)?
        <View style={tw`flex-1 items-center justify-center`}><Text>No access to camera</Text></View>
   :( <>
   <View style={tw`w-full mt-6 items-center`}>
          {photo ? (
            <Image source={{ uri: photo.uri }} style={tw`w-48 h-48 rounded-full mb-4`} />
          ) : (
            <CameraView
              ref={cameraRef}
              style={tw`w-48 h-48 rounded-full mb-4`}
              ratio="1:1"
            />
          )}
          <Button
            text={photo ? 'Retake Photo' : 'Capture Photo'}
            pill
            style={tw`w-full mb-4`}
            onPress={photo ? () => setPhoto(null) : takePicture}
          />
        </View>
        <Button
          text="Next: Service Details"
          pill
          style={tw`w-full mt-4`}
          onPress={() => router.push('/auth/sp/service-details')}
          disabled={!photo}
        />
      </> )}
      </View>
    </AuthLayout>
  );
} 