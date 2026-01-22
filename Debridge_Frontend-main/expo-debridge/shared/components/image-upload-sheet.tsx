import { Cloudinary, CloudinaryUploadResponse } from '@/libs/cloudinary';
import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Application from 'expo-application';
import * as IntentLauncher from 'expo-intent-launcher';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Text, TouchableOpacity, View, Linking, Platform } from 'react-native';
import Button from './button';
import CustomBottomSheetModal from './custom-bottom-sheet-modal';
import { useDynamcicColors } from '@/hooks/useThemeStyles';

interface ImageUploadSheetProps {
  visible: boolean;
  onClose: () => void;
  onUploaded?: (result: CloudinaryUploadResponse) => void;
  aspectRatio?: number;
}

const ImageUploadSheet = ({ visible, onClose, onUploaded, aspectRatio = 1 }: ImageUploadSheetProps) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { primary, heading: headingColor } = useDynamcicColors();

  const openAppSettings = async () => {
    try {
      if (Platform.OS === 'ios') {
        // iOS: Opens your app's specific settings page
        await Linking.openURL('app-settings:');
      } else {
        // Android: Opens your app's specific settings page with permissions visible
        await IntentLauncher.startActivityAsync(
          IntentLauncher.ActivityAction.APPLICATION_DETAILS_SETTINGS,
          {
            data: 'package:' + Application.applicationId,
          }
        );
      }
    } catch (error) {
      console.log('Error opening settings:', error);
      // Fallback to general settings if the above fails
      Linking.openSettings();
    }
  };

  const showPermissionAlert = (type: 'camera' | 'library') => {
    const permissionType = type === 'camera' ? 'Camera' : 'Photo Library';
    
    Alert.alert(
      `${permissionType} Permission Required`,
      `Please enable ${permissionType} access in your device settings to upload images.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Open Settings',
          onPress: openAppSettings,
        },
      ]
    );
  };

  const handlePicked = async (result: ImagePicker.ImagePickerResult) => {
    if (result.canceled) return;

    const asset = result.assets?.[0];
    if (!asset?.uri) return;

    try {
      setUploading(true);
      setError(null);
      const upload = await Cloudinary.upload(asset.uri, {
        tags: ['profile', 'mobile'],
      });
      onUploaded?.(upload);
      onClose?.();
    } catch (e) {
      console.log('[ImageUploadSheet] Upload error', e);
      const errorMessage = e instanceof Error ? e.message : 'Upload failed';
      setError(errorMessage);
      
      Alert.alert(
        'Upload Failed',
        'There was an error uploading your image. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    setUploading(false);
    setError(null);
  }, [visible]);

  const handleCamera = async () => {
    if (uploading) return;

    try {
      // Check current permission status first
      const currentStatus = await ImagePicker.getCameraPermissionsAsync();
      
      if (currentStatus.status === 'denied' && !currentStatus.canAskAgain) {
        // Permission was permanently denied
        showPermissionAlert('camera');
        return;
      }

      const { granted, canAskAgain } = await ImagePicker.requestCameraPermissionsAsync();

      if (!granted) {
        console.log('Camera permission denied');
        // If user denied and we can't ask again, guide them to settings
        if (!canAskAgain) {
          showPermissionAlert('camera');
        }
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [Math.round(aspectRatio * 10), 10],
        quality: 0.7,
      });

      await handlePicked(result);
    } catch (error) {
      console.log('Camera error:', error);
      setError('Camera access failed');
      Alert.alert(
        'Camera Error',
        'Unable to access camera. Please check your permissions.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: openAppSettings },
        ]
      );
    }
  };

  const handleFile = async () => {
    if (uploading) return;

    try {
      // Check current permission status first
      const currentStatus = await ImagePicker.getMediaLibraryPermissionsAsync();
      
      if (currentStatus.status === 'denied' && !currentStatus.canAskAgain) {
        // Permission was permanently denied
        showPermissionAlert('library');
        return;
      }

      const { granted, canAskAgain } = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!granted) {
        console.log('Media library permission denied');
        // If user denied and we can't ask again, guide them to settings
        if (!canAskAgain) {
          showPermissionAlert('library');
        }
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [Math.round(aspectRatio * 10), 10],
        quality: 0.7,
      });

      await handlePicked(result);
    } catch (error) {
      console.log('Media library error:', error);
      setError('Media library access failed');
      Alert.alert(
        'Media Library Error',
        'Unable to access photo library. Please check your permissions.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: openAppSettings },
        ]
      );
    }
  };

  const handleCancel = () => {
    if (uploading) return;
    setError(null);
    onClose();
  };

  const { theme } = useThemeStrs();

  return (
    <CustomBottomSheetModal
      visible={visible}
      onClose={onClose}
      heading={uploading ? 'Uploading Image' : 'Add Image'}
      style={tw`container`}
      preventSwipeClose={uploading}
    >
      <View style={tw`container py-2 items-center gap-3`}>
        {error && (
          <View style={tw`w-full bg-red-100 dark:bg-red-900/30 p-3 rounded-lg mb-2`}>
            <Text style={tw`text-red-700 dark:text-red-300 text-sm text-center`}>
              {error}
            </Text>
          </View>
        )}

        {uploading ? (
          <ActivityIndicator size="large" color={tw.color(`${primary}-${theme}`)} />
        ) : (
          <View style={tw`flex-row justify-center gap-2.5`}>
            <TouchableOpacity
              style={tw`flex-1 bg-card-${theme} py-5 rounded-xl items-center justify-center`}
              onPress={handleCamera}
            >
              <MaterialIcons name="photo-camera" size={38} color={tw.color(`${primary}-${theme}`)} />
              <Text style={tw`text-sm+ text-${primary}-${theme} mt-2`}>Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={tw`flex-1 bg-card-${theme} py-5 rounded-xl items-center justify-center`}
              onPress={handleFile}
            >
              <MaterialIcons name="insert-drive-file" size={38} color={tw.color(`${primary}-${theme}`)} />
              <Text style={tw`text-sm+ text-${primary}-${theme} mt-2`}>Files</Text>
            </TouchableOpacity>
          </View>
        )}

        {!uploading && (
          <Button
            onPress={handleCancel}
            text="Cancel"
            type="dark"
            pill
            style={tw`w-full mt-5`}
          />
        )}
      </View>
    </CustomBottomSheetModal>
  );
};

export default ImageUploadSheet;
