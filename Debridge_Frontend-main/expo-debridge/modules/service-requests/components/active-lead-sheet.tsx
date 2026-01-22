import tw from '@/libs/twrnc';
import { useSidebarStore } from '@/store/sidebar-store';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { Dimensions, Modal, Pressable, StyleProp, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import Animated, {
    Extrapolate,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withTiming
} from 'react-native-reanimated';

interface ActiveLeadSheetProps {
    visible: boolean;
    onClose?: () => void;
    heading?: string;
    children?: React.ReactNode;
    snapPoints?: (string | number)[];
    style?: StyleProp<ViewStyle>;
    containerStyle?: StyleProp<ViewStyle>;
    bgStyle?: StyleProp<ViewStyle>;
    index?: number;
}

// Convert snap points to numbers for easier calculation
const getSnapPointValue = (snapPoint: string | number, screenHeight: number): number => {
    if (typeof snapPoint === 'number') return snapPoint;
    if (typeof snapPoint === 'string' && snapPoint.endsWith('%')) {
        const percentage = parseFloat(snapPoint.replace('%', '')) / 100;
        return screenHeight * percentage;
    }
    return screenHeight * 0.4; // Default 40%
};

const ActiveLeadSheet: React.FC<ActiveLeadSheetProps> = ({
    visible,
    heading,
    children,
    snapPoints = ['40%'],
    style = tw`container`,
    containerStyle,
    bgStyle,
    index = 0,
}) => {
    const translateY = useSharedValue(1000); // Start off-screen
    const backdropOpacity = useSharedValue(0);

    const { height: screenHeight } = Dimensions.get('window');
    const targetSnapPoint = getSnapPointValue(snapPoints[index] || snapPoints[0], screenHeight);
    const maxTranslateY = screenHeight - targetSnapPoint;

    useEffect(() => {
        if (visible) {
            // Animate in
            translateY.value = withTiming(maxTranslateY, {
            });
            backdropOpacity.value = withTiming(0.5, { duration: 300 });
        } else {
            // Animate out
            translateY.value = withTiming(1000, { duration: 300 });
            backdropOpacity.value = withTiming(0, { duration: 300 });
        }
    }, [visible, maxTranslateY]);

    const sheetAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    const backdropAnimatedStyle = useAnimatedStyle(() => ({
        opacity: backdropOpacity.value,
    }));

    const handleIndicatorStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            translateY.value,
            [maxTranslateY - 50, maxTranslateY],
            [0, 1],
            Extrapolate.CLAMP
        );

        return {
            opacity,
        };
    });

    const onCloseProp = useSidebarStore((s) => s.toggleSidebar);
    const onClose = () => {
        onCloseProp()
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={onClose}
            statusBarTranslucent
        >
           
            {/* Sheet Container */}
            <Animated.View
                style={[
                    tw`absolute bottom-0 left-0 right-0`,
                    { height: screenHeight },
                    sheetAnimatedStyle,
                    //{ backgroundColor: 'red' }
                ]}
            >


                {/* Sheet Content */}
                <Animated.View
                    style={[
                        tw`flex-1  rounded-t-3xl`,
                        bgStyle,
                        style,
                        //{backgroundColor:'transparent'}
                    ]}
                >

                    {/* Handle Indicator */}
                    <Animated.View
                        style={[
                            tw`w-full items-center py-2`,
                            handleIndicatorStyle,
                        ]}
                    >
                        <View style={tw`w-12 h-1 bg-gray-300 rounded-full`} />
                    </Animated.View>

                    {/* Header with close button */}
                    <View style={tw`flex-row items-center justify-between px-4 py-3`}>
                        {heading && (
                            <Text style={tw`text-xl font-semibold text-heading-light text-center flex-1`}>
                                {heading}
                            </Text>
                        )}
                        <TouchableOpacity
                            onPress={onClose}
                            style={tw`p-2 -mr-2`}
                        >
                            <Ionicons name="close" size={24} color={tw.color('paragraph-light/50')!} />
                        </TouchableOpacity>
                    </View>

                    {/* Content */}
                    <View style={[tw`flex-1`, containerStyle]}>
                        {children}
                    </View>
                </Animated.View>
            </Animated.View>
        </Modal>
    );
};

export default ActiveLeadSheet;
