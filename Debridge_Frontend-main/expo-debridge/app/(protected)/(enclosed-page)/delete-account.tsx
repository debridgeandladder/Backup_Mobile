import { EnclosedLayout } from "@/components/enclosed-layout";
import tw from "@/libs/twrnc";
import { usePromptOverlayStore } from "@/store";
import { useThemeStrs } from "@/store/theme-store";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { AuthHeader } from "@/modules/auth/components";
import { usePrimaryColor } from "@/hooks/useThemeStyles";
import BridgexLogoSmall from "@/components/bridgex-logo-small";

const DeleteAccount = () => {
  const { theme } = useThemeStrs();
  const Alert = usePromptOverlayStore();
  const primary = usePrimaryColor();

  const handleDeleteAccount = () => {
    Alert.show(
      'Confirm Account Deletion',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'default' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            // TODO: Implement account deletion API
            console.log('Account deletion requested');
            Alert.show(
              'Account Deletion',
              'Your account deletion request has been submitted. You will be logged out.',
              [{ text: 'OK' }],
              'info'
            );
          }
        }
      ],
      'error'
    );
  };

  return (
    <EnclosedLayout heading="Delete Account">
      <ScrollView scrollEnabled={false} style={tw`flex-1 bg-page-light`} contentContainerStyle={tw`flex-grow gap-4 py-6 px-4`}>
        <BridgexLogoSmall light />
        <View style={tw`gap-4`}>
          <Text style={tw`text-sm text-paragraph-${theme} text-center`}>
            This will permanently delete your account and all associated data.
          </Text>
        </View>

        <TouchableOpacity
          style={tw`bg-red-500 rounded-full py-4 w-4/5 mx-auto mt-6`}
          onPress={handleDeleteAccount}
        >
          <View style={tw`gap-4 items-center flex-row centered`}>
            <Text style={tw`text-white font-semibold text-lg`}>
              Delete My Account
            </Text>
            <Ionicons name="trash" size={20} color="white" />
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Floating Delete Button */}
      <Animated.View
        entering={FadeInDown.duration(800)}
        style={tw`absolute bottom-12 left-0 right-0 items-center`}
      >
      </Animated.View>
    </EnclosedLayout>
  );
};

export default DeleteAccount;
