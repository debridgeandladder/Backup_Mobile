import { USER_ROLES } from "@/consts";
import { getPrimaryColor } from "@/hooks/useThemeStyles";
import tw from "@/libs/twrnc";
import { useAuthStore } from "@/modules/auth/store/auth-store";
import { useUserStore } from "@/store";
import { LinearGradient } from "expo-linear-gradient";

export const createStackHeader = (theme: string, invertY?: boolean) => {
  const role = useUserStore.getState().profile?.role
  const primary = getPrimaryColor(role || USER_ROLES.SERVICE_USER);
  return ({
    headerTitleStyle: tw`text-lg text-center font-bold`,
    headerTintColor: "#fff", //tw.color(`heading-${theme === 'dark' ? theme : 'light3'}`),
    headerBackground: () => (
      <LinearGradient
        colors={[
          theme === "dark"
            ? tw.color(primary + "-dark")!
            : tw.color(primary + "-light")!,
          theme === "dark" ? tw.color("page-dark")! : tw.color(primary)!,
        ]}
        start={{ x: 0.5, y: invertY ? 1 : 0 }}
        end={{ x: 0.5, y: invertY ? 0 : 1 }}
        style={tw`w-full h-full`}
      />
    ),
    headerBackTitle: "Back",
    headerBackButtonDisplayMode: "minimal",
  });
}
export default createStackHeader;
