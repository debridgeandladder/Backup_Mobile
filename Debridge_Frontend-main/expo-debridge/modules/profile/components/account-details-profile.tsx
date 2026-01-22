import tw from "@/libs/twrnc";
import { useUserRole } from "@/modules/auth/hooks/use-user-role";
import { UserRole } from "@/modules/auth/types/user";
import { useProviderServiceTags } from "@/modules/profile/hooks/useServiceTags";
import { getVerificationData } from "@/modules/profile/utils";
import { useUserStore } from "@/store/user-store";
import { format } from "date-fns";
import React from "react";
import { SectionList } from "react-native";
import SectionTitle from "./section-title";
import AccountItem from "./account-item";
import { SectionDataItem } from "../types";
import { PAGES } from "@/consts/pages";
import { router } from "expo-router";

interface AccountDetailsProfileProps {
  onOccupationPress?: () => void;
}

export const AccountDetailsProfile = ({ onOccupationPress }: AccountDetailsProfileProps) => {
  const profile = useUserStore((s) => s.profile);
  const userRole = useUserRole();
  const isServiceProvider = userRole === UserRole.SERVICE_PROVIDER;
  const userRoleFormatted = (userRole?.replace("_", " ") || "");

  const kycStatus = "pending";

  const sTags = useProviderServiceTags(profile?.id);
  const service = sTags.data?.at(0)?.name || (isServiceProvider ? "Not set" : profile?.email);

  const sections: { title: string; data: SectionDataItem[] }[] = [
    {
      title: "Account",
      data: [{ label: "Type", type: "info", value: userRoleFormatted }],
    },
    {
      title: "Info",
      data: [
        { label: "Name", value: profile?.full_name },

        ...(isServiceProvider ? [{ label: "Occupation", value: service, onPress: onOccupationPress }] : []),

        { label: "Email", value: profile?.email },
        { label: "Phone", value: profile?.phone_number },
        {
          label: "Date Registered",
          value: format(new Date(profile?.created_at || ""), "MMM, yyyy"),
        }
      ],
    },
    {
      title: "Verification Status",
      data: [
        { label: "Email", ...getVerificationData(profile?.emailverified!) },
        { label: "Phone", ...getVerificationData(profile?.phoneverified!) },
        ...(isServiceProvider ? [{ label: "KYC", ...getVerificationData(kycStatus) }] : []),
      ],
    },
    {
      title: "Manage",
      data: [
        { label: "Edit Details", type: "", value: "", icon: "arrow-right", onPress: () => router.push(PAGES.SETTINGS) },
        { label: "Delete Account", type: "danger", value: "", icon: "trash", onPress: () => router.push(PAGES.DELETE_ACCOUNT) },
      ],
    },
  ];

  return (
    <SectionList
      scrollEnabled={false}
      sections={sections}
      keyExtractor={(item, index) => `${item.label} + ${index}`}
      renderSectionHeader={({ section }) =>
        section.title ? <SectionTitle title={section.title} /> : null
      }
      renderItem={({ item, index, section }) => (
        <AccountItem item={item} index={index} section={section} />
      )}
      contentContainerStyle={tw`p4`}
    />
  );
};
