import tw from "@/libs/twrnc";
import React, { useMemo } from "react";
import { SectionList, Text, View } from "react-native";
import { EnclosedLayout } from "@/components/enclosed-layout";
import SectionTitle from "@/modules/profile/components/section-title";
import SettingsItem from "@/modules/profile/components/settings-item";
import { SectionDataItem } from "@/modules/profile/types";
import { Href, router } from "expo-router";
import { PAGES } from "@/consts/pages";
import { useSettingsStore, SETTINGS_KEYS } from "@/store";
import { useUserStore } from "@/store/user-store";
import { useVerificationStatus } from "@/modules/profile/hooks/useVerificationStatus";
import { usePromptOverlayStore } from "@/store/prompt-overlay-store";
import { Ionicons } from "@expo/vector-icons";
import { useDynamcicColors, usePrimaryColor } from "@/hooks/useThemeStyles";
import { UserRole } from "@/modules/auth/types";


const Settings = () => {
  const settings = useSettingsStore((s) => s.settings);
  const setSetting = useSettingsStore((s) => s.setSetting);
  const userId = useUserStore((s) => s.profile?.id);
  const userRole = useUserStore((s) => s.profile?.role);
  const { data: verificationData, isLoading, error } = useVerificationStatus(userId || '');
  const NavigateTo = (route: Href) => () => router.push(route)
  const { primary, heading } = useDynamcicColors();
  const Alert = usePromptOverlayStore();


  const message = useMemo(() => (
    <View style={tw`gap-2`}>

      {/* Phone */}
      <View style={tw`flex-row justify-between items-center bg-gray-100 p-3 rounded-xl`}>
        <Text style={tw`text-base font-medium`}>Phone</Text>

        {verificationData?.phoneverified ? (
          <View style={tw`flex-row items-center gap-1`}>
            <Ionicons
              name="checkmark-circle"
              size={22}
              color={tw.color(heading)}
            />
            <Text style={tw`text-${primary} font-medium`}>Verified</Text>
          </View>
        ) : (
          <Text style={tw`text-red-500`}>Not Verified</Text>
        )}
      </View>

      {/* Email */}
      <View style={tw`flex-row justify-between items-center bg-gray-100 p-3 rounded-xl`}>
        <Text style={tw`text-base font-medium`}>Email</Text>

        {verificationData?.emailverified ? (
          <View style={tw`flex-row items-center gap-1`}>
            <Ionicons
              name="checkmark-circle"
              size={22}
              color={tw.color(heading)}
            />
            <Text style={tw`text-${primary} font-medium`}>Verified</Text>
          </View>
        ) : (
          <Text style={tw`text-red-500`}>Not Verified</Text>
        )}
      </View>

    </View>
  ), [verificationData]);
  ;

  const handle2FA = () => {
    console.log("HANDLE 2FA", { verificationData });
    if (isLoading) return;
    if (error) {
      Alert.show(
        'Error',
        'Failed to load verification status.',
        [{ text: 'OK' }],
      );
      return;
    }
    Alert.show(
      'Two Factor Authentication Status',
      message,
      [{ text: 'OK' }],
    );
  };
  const sections: { title: string; data: (SectionDataItem)[] }[] = [
    {
      title: "Account",
      data: [
        { label: "Username", onPress: NavigateTo(PAGES.CHANGE_USERNAME) },
        { label: "Change phone number", onPress: NavigateTo(PAGES.CHANGE_PHONE_NUMBER) },
        userRole === UserRole.SERVICE_PROVIDER && {
          label: "Service Description & Occupation",
          onPress: NavigateTo(PAGES.EDIT_PROVIDER_DETAILS)
        }

      ].filter(Boolean),
    },
    {
      title: "Privacy & Security",
      data: [
        { label: "Two-factor Authentication", onPress: handle2FA },
        { label: "Reset Password", onPress: NavigateTo(PAGES.CHANGE_PASSWORD) },
      ],
    },
    {
      title: "Preferences",
      data: [
        { label: "Location", type: "boolean", value: settings[SETTINGS_KEYS.LOCATION], onPress: () => setSetting(SETTINGS_KEYS.LOCATION, !settings[SETTINGS_KEYS.LOCATION]) },
        { label: "Notifications", type: "boolean", value: settings[SETTINGS_KEYS.NOTIFICATIONS], onPress: () => setSetting(SETTINGS_KEYS.NOTIFICATIONS, !settings[SETTINGS_KEYS.NOTIFICATIONS]) },
      ],
    },
  ];

  return (
    <EnclosedLayout heading="Settings">
      <SectionList
        scrollEnabled={false}
        sections={sections}
        keyExtractor={(item, index) => `${item.label} + ${index}`}
        renderSectionHeader={({ section }) =>
          section.title ? <SectionTitle title={section.title} /> : null
        }
        renderItem={({ item, index, section }) => (
          <SettingsItem item={item} index={index} section={section} />
        )}
        contentContainerStyle={tw``}
      />
    </EnclosedLayout>
  );
};

export default Settings;
