import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import React from 'react';
import { Image, Text, View, ViewStyle } from 'react-native';
import { usePrimaryColor } from '@/hooks/useThemeStyles';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';

interface AvatarProps {
  firstname: string;
  lastname?: string;
  photoUrl?: string;
  size?: AvatarSize;
  style?: ViewStyle;
}

const sizeMap: Record<AvatarSize, { size: number; fontSize: number }> = {
  xs: { size: 24, fontSize: 10 },
  sm: { size: 32, fontSize: 12 },
  md: { size: 40, fontSize: 14 },
  lg: { size: 48, fontSize: 16 },
  xl: { size: 56, fontSize: 18 },
  '2xl': { size: 64, fontSize: 20 },
  '3xl': { size: 80, fontSize: 24 },
  '4xl': { size: 96, fontSize: 28 },
  '5xl': { size: 120, fontSize: 36 },
};

const Avatar: React.FC<AvatarProps> = ({
  firstname='',
  lastname='',
  photoUrl='',
  size = 'md',
  style,
}) => {
  const { theme } = useThemeStrs();
  const primary = usePrimaryColor();
  const { size: avatarSize, fontSize } = sizeMap[size];

  // Generate initials from firstname and lastname
  const getInitials = () => {
    const firstInitial = firstname?.charAt(0)?.toUpperCase() || '';
    const lastInitial = lastname?.charAt(0)?.toUpperCase()
      || firstname.split(' ').at(1)?.charAt(0)?.toUpperCase() || '';
    return firstInitial + lastInitial;
  };

  const initials = getInitials();

  return (
    <View
      style={[
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius: avatarSize / 2,
        },
        tw`bg-${primary}-${theme} items-center justify-center`,
        style,
      ]}
    >
      {photoUrl ? (
        <Image
          source={{ uri: photoUrl }}
          style={{
            width: avatarSize,
            height: avatarSize,
            borderRadius: avatarSize / 2,
          }}
          resizeMode="cover"
        />
      ) : (
        <Text
          style={[
            {
              fontSize,
              fontWeight: '600',
            },
            tw`text-white`,
          ]}
        >
          {initials}
        </Text>
      )}
    </View>
  );
};

export default Avatar;
