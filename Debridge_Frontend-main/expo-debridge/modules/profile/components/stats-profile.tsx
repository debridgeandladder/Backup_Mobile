import tw from '@/libs/twrnc';
import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Dimensions, Text, View, TouchableOpacity } from 'react-native';
import Field from './field';
import CustomBottomSheetModal from '@/components/custom-bottom-sheet-modal';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { PieChart } from 'react-native-gifted-charts'
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { usePrimaryColor, useHeadingColor } from '@/hooks/useThemeStyles';
import { useDashboardStats } from '@/hooks/useDashboardStats';

interface StatsProfileProps {
    providerId: string;
}

type DurationOption = { value: 'week' | 'month' | 'all'; label: string };

const durationOptions: DurationOption[] = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'all', label: 'All Time' },
];

const StatsProfile: React.FC<StatsProfileProps> = ({
    providerId,
}) => {
    const [selectedDuration, setSelectedDuration] = useState('week');
    const [showPeriodSheet, setShowPeriodSheet] = useState(false);
    const primary = usePrimaryColor();
    const heading = useHeadingColor();

    const { control } = useForm({
        defaultValues: {
            duration: 'week',
        },
    });

    const stats = useDashboardStats(selectedDuration as 'week' | 'month' | 'all');

    // Animated donut chart data
    const donutData = useMemo(() => {
        const primaryColor = tw.color(`${primary}`) || '#6C5CE7';
        const secondaryColor = '#E0E0E0';

        return [
            {
                value: stats.conversionRate,
                color: primaryColor,
                text: `${stats.conversionRate.toFixed(1)}%`,
                textColor: tw.color(`${heading}-light`) || '#111827',
                textSize: 12,
                textFontSize: 14,
            },
            {
                value: 100 - stats.conversionRate,
                color: secondaryColor,
                text: `${(100 - stats.conversionRate).toFixed(1)}%`,
                textColor: tw.color(`${heading}-light`) || '#111827',
                textSize: 12,
                textFontSize: 14,
            },
        ];
    }, [stats, selectedDuration]);

    const screenWidth = Dimensions.get('window').width - 32;

    return (
        <View style={tw`container py-4`}>
            {/* Header with duration selector */}
            <View style={tw`flex-row justify-between items-center py-2 mb-4`}>
                <Text style={tw`text-${heading}-light text-center text-xs font-medium`}>
                    Stats
                </Text>
                <TouchableOpacity
                    onPress={() => setShowPeriodSheet(true)}
                    style={tw`w-36 border-${heading}-light/80 border-[0.5px] py-1 centered flex-row px-2 rounded-md`}
                >
                    <Text style={tw`text-xs rounded-sm font-semibold text-${heading}-light flex-1`}>
                        {durationOptions.find(d => d.value === selectedDuration)?.label}
                    </Text>
                    <Ionicons name='chevron-down' size={12} color={tw.color(`${heading}-light`)} />
                </TouchableOpacity>
            </View>

            {/* Animated Donut Chart */}
            <Animated.View entering={ZoomIn.delay(1000)} style={tw`rounded-2xl p-4 items-center`}>


                <PieChart
                    donut
                    data={donutData}
                    radius={90}
                    innerRadius={30}
                    edgesRadius={20}
                    innerCircleBorderWidth={5}
                    innerCircleBorderColor={'#e0e0e0'}
                    extraRadius={5}
                    showText
                    isAnimated
                    textColor={tw.color(`${heading}-light`) || '#111827'}
                    //textBackgroundColor='#fff'
                    animationDuration={1000}
                    focusOnPress={true}
                //inactiveSegmentOpacity={0.6}
                />
            </Animated.View>

            {/* Legend */}
            <View style={tw`mt-6 flex-row justify-center gap-8`}>
                <View style={tw`flex-row items-center gap-2`}>
                    <View style={[tw`w-3 h-3 rounded-full`, { backgroundColor: tw.color(`${primary}`) || '#6C5CE7' }]} />
                    <Text style={tw`text-xs text-paragraph-light`}>Converted</Text>
                </View>
                <View style={tw`flex-row items-center gap-2`}>
                    <View style={[tw`w-3 h-3 rounded-full`, { backgroundColor: '#E0E0E0' }]} />
                    <Text style={tw`text-xs text-paragraph-light`}>Others</Text>
                </View>
            </View>

            {/* Stats Summary */}
            <View style={tw`mt-6`}>
                <Field
                    name="Conversion Rate"
                    value={`${stats.conversionRate.toFixed(1)}%`}
                    bold
                />
                <Field
                    name="Total Leads"
                    value={stats.totalLeads.toString()}
                />
                <Field
                    name="Converted Leads"
                    value={stats.convertedLeads.toString()}
                />
            </View>

            {/* Period Bottom Sheet */}
            <CustomBottomSheetModal
                visible={showPeriodSheet}
                onClose={() => setShowPeriodSheet(false)}
                heading="Select Period"
                snapPoints={["50%", "80%"]}
            >
                <BottomSheetFlatList<DurationOption>
                    data={durationOptions}
                    keyExtractor={(item: DurationOption) => item.value}
                    contentContainerStyle={tw`pb-6`}
                    renderItem={({ item }: { item: DurationOption }) => (
                        <TouchableOpacity
                            onPress={() => {
                                setSelectedDuration(item.value);
                                setShowPeriodSheet(false);
                            }}
                            style={tw`px-4 py-4 border-t-[0.5px] border-sub-paragraph-light/50`}
                        >
                            <Text style={tw`text-base text-paragraph-light font-normal`}>{item.label}</Text>
                        </TouchableOpacity>
                    )}
                />
            </CustomBottomSheetModal>
        </View>
    );
};

export default StatsProfile;
