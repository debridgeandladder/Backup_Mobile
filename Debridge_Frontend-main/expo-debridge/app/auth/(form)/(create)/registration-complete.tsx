import { Button } from "@/components";
import tw from "@/libs/twrnc";
import { AuthHeader, AuthLayout } from "@/modules/auth/components";
import { useSetFirstSignup } from "@/modules/auth/hooks";
import {
  TokenManager
} from "@/modules/auth/services";
import { useAuthStore } from "@/modules/auth/store/auth-store";
import { UserRole } from "@/modules/auth/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { TouchableOpacity, View } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";

export default function RegistrationCompleteScreen() {
  const newUserInfo = useAuthStore(s => s.newUserInfo);
  const router = useRouter();
  useSetFirstSignup();

  // Map role to subtitle
  let subtitle = `Your ${newUserInfo.role === UserRole.SERVICE_PROVIDER
    ? "Service Provider"
    : "Service User"
    } account has been successfully activated.`;


  const handleNextSteps = () => {
    // Navigate to login screen
    router.replace("/auth/login");
  };

  return (
    <AuthLayout centered>
      <View style={tw`flex-1 items-center`}>
        <AuthHeader title="All Set!" subtitle={subtitle} centered />

        <Animated.View
          entering={ZoomIn.delay(200).duration(400)}
          style={tw`my-8 items-center`}
        >
          <TouchableOpacity onPress={handleNextSteps}>
            <Ionicons
              name="checkmark-circle"
              size={96}
              color={tw.color("green-500")}
            />
          </TouchableOpacity>
        </Animated.View>
      </View>
      <Button
        text="Continue to Login"
        type="primary"
        pill
        onPress={handleNextSteps}
        style={tw`w mt-10 mx-10`}
      />
    </AuthLayout>
  );
}
