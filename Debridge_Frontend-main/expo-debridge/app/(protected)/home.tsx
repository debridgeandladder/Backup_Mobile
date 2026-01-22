import { LoadingPage } from "@/components";
import tw from "@/libs/twrnc";
import { LogoLayout } from "@/modules/auth/components";
import { useSetFirstSignup, useUserRole } from "@/modules/auth/hooks";
import { UserRole } from "@/modules/auth/types";
import { useThemeStrs } from "@/store/theme-store";
import { Redirect } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator } from "react-native";

export default function Home() {
  const { theme2 } = useThemeStrs();

  const role = useUserRole();
  useSetFirstSignup();


  if (!role) return <LoadingPage />;
  if (role === UserRole.SERVICE_PROVIDER) return <Redirect href={"/sp/home"} />;
  if (role === UserRole.SERVICE_USER) return <Redirect href={"/su/home"} />;

  return (
    <LogoLayout>
      <ActivityIndicator color={tw.color(`paragraph-${theme2}`)} />
    </LogoLayout>
  );
}
