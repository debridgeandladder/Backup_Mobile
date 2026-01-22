import { ComponentProps, forwardRef } from "react";
import { Image, ImageStyle } from "react-native";
import tw from "@/libs/twrnc";
import { useIsServiceProvider } from "@/modules/auth/hooks/use-user-role";
import { IMAGES } from "@/consts/images";
import { usePageRole } from "@/hooks";
import { USER_ROLES } from "@/consts";
import { UserRole } from "@/modules/auth/types";

interface BridgeXLogoProps {
  role?: UserRole;
  style?: ImageStyle;
  size?: number;
}

export const BridgeXLogo = forwardRef<Image, BridgeXLogoProps>(
  ({ role, style, size }, ref) => {
    const resolvedRole = usePageRole(role);
    const isServiceProvider = resolvedRole === UserRole.SERVICE_PROVIDER;
    const source = isServiceProvider
      ? IMAGES.bridgexLogoBlue
      : IMAGES.bridgexLogoGreen;

    return (
      <Image
        ref={ref}
        source={source}
        style={[
          tw.style(
            size ? `w-[${size}px ] h-[${size}px]` : "w-28 h-28",
            `rounded-full shadow-xl`
          ),
          style,
        ]}
        resizeMode="contain"
      />
    );
  }
);

BridgeXLogo.displayName = "BridgeXLogo";
