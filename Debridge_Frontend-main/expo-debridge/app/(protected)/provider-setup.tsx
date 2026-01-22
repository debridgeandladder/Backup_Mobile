import { Button } from "@/components";
import tw from "@/libs/twrnc";
import { AuthHeader, AuthLayout } from "@/modules/auth/components";
import { PAGES } from "@/consts/pages";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { usePrimaryColor } from "@/hooks";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUserStore } from "@/store";

export default function ProviderSetupScreen() {
  const router = useRouter();
  const handleUpdateAccount = () => {
    router.replace(PAGES.EDIT_PROVIDER_DETAILS);
  };

  const primary = usePrimaryColor();
  const profile = useUserStore((s) => s.profile);
  const firstName = profile?.full_name.split(' ').at(0)
  return (
    <SafeAreaView edges={['top', 'bottom']} style={tw`flex-1`}>
      <AuthLayout centered>
        <View style={tw`flex-1 items-center py-12 `}>
          <AuthHeader centered
            title="Provider Setup"
            subtitle={firstName + ", please add your service details to get started"}
          />

          <Animated.View
            entering={ZoomIn.delay(200).duration(400)}
            style={tw`my-8 items-center`}
          >
            <TouchableOpacity onPress={handleUpdateAccount}>
              <Ionicons
                name="person-circle"
                size={96}
                color={tw.color(primary)}
              />
            </TouchableOpacity>
          </Animated.View>

          <View style={tw`items-center px-6`}>
            <View style={tw`text-center mb-4`}>
              <View style={tw`text-xl font-bold text-heading-light mb-2 text-center`}>
                Update your service provider details
              </View>
              <View style={tw`text-base text-paragraph-light text-center`}>
                We need more information to allow you to operate as a service provider on projects.
              </View>
            </View>
          </View>

          <Button
            text="Update my account"
            type="primary"
            pill
            onPress={handleUpdateAccount}
            style={tw`mt-8 mx-10`}
          />
        </View>
      </AuthLayout>
    </SafeAreaView>
  );
}
