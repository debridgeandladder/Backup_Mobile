import { USER_ROLES } from '@/consts';
import { IMAGES } from '@/consts/images';
import { usePageRole, usePrimaryColor } from '@/hooks/useThemeStyles';
import tw from '@/libs/twrnc';
import React from 'react';
import { Image, StyleProp, Text, View, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { BridgexDot } from './bridgex-dot';
import { UserRole } from '@/modules/auth/types';

interface BridgexLogoSmallProps {
  style?: StyleProp<ViewStyle>;
  light?: boolean;
  showTagline?: boolean;
  showTitle?: boolean;
  hideImage?: boolean;
  forceRole?: UserRole;
}

export default function BridgexLogoSmall({ hideImage, light, showTagline, showTitle, style, forceRole }: BridgexLogoSmallProps) {
  const primary = usePrimaryColor()
  const role = usePageRole(forceRole)
  const isSP = role === USER_ROLES.SERVICE_PROVIDER
  showTitle = showTitle ?? isSP
  hideImage = hideImage ?? isSP
  return (
    <View style={[tw`flex-col items-center`, style]}>
      <View style={tw`flex-col  items-center gap-2 `}>
        {!hideImage &&
          <Image
            source={IMAGES.bridgexLogoSmall}
            style={tw`ml-[25]`}
            width={88}
            height={75}
            resizeMode="contain"
            alt="BridgeX Logo"
          />}
        {showTitle && (
          <Animated.Text style={tw`text-[30px] font-bold ${light ? 'text-black' : 'text-white'}`}>
            Bridge<Text style={tw` text-${primary} text-[34px]`}>X</Text>
          </Animated.Text>
        )}
        {isSP && <View style={tw` flex-row gap-0.25 centered absolute bottom-[-6px] left-[0] absolute`}>
          <BridgexDot size={15} icon role={USER_ROLES.SERVICE_PROVIDER} />
          <Text style={tw`text-${primary} text-2xs font-medium mt-0.25`}>Providers</Text>
        </View>}
      </View>
      {showTagline && (
        <Text style={tw.style(
          'text-base font-medium-italic mt-1',
          light ? 'text-' + primary : 'text-white'
        )}>
          Your bridge to trusted services
        </Text>
      )}
    </View>
  );
}
