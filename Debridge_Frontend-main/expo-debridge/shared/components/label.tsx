import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store';
import React from 'react';
import { Text, TextProps } from 'react-native';
import { usePrimaryColor } from '@/hooks/useThemeStyles';

type LabelProps = {
    text?: string;
    light?: boolean;
    children?: React.ReactNode;
    style?: TextProps['style'];
    notFloating?: boolean;
};


export const Label: React.FC<LabelProps> = ({ notFloating, text, children, light = true, style }) => {
    const theme = useThemeStr()
    const primary = usePrimaryColor()
    return (
        <Text
            style={[
                tw.style(
                    light ? `text-${primary}-${theme}` : `text-dark-${theme}`,
                    ' font-normal ml-2',
                    !notFloating ? `absolute -top-2 left-2 bg-page-${theme} z-50 px-1.5` : 'mb-1 ',
                ),
                style,
            ]}
        >
            {text}
            {children}
        </Text>
    );
};
export default Label;
