import { useDynamcicColors } from '@/hooks/useThemeStyles';
import tw from '@/libs/twrnc';
import React, { useRef, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import PagerView from 'react-native-pager-view';

interface Tab {
    key: string;
    title: string;
    content: React.ReactNode;
}

interface SwipeableTabsProps {
    tabs: Tab[];
    initialTab?: string;
    tabStyle?: any;
    activeTabStyle?: any;
    inactiveTabStyle?: any;
    showScrollView?: boolean;
    scrollEnabled?: boolean;
}

const SwipeableTabs: React.FC<SwipeableTabsProps> = ({
    tabs,
    initialTab,
    tabStyle,
    activeTabStyle,
    inactiveTabStyle,
    scrollEnabled = true,
}) => {
    const [activeTab, setActiveTab] = useState(
        initialTab || tabs[0]?.key || ''
    );

    const activeIndex = tabs.findIndex(tab => tab.key === activeTab);

    const handlePageChange = (event: any) => {
        const index = event.nativeEvent.position;
        setActiveTab(tabs[index]?.key || '');
    };

    const handleTabPress = (tabIdx: number) => {
        pagerRef.current?.setPage(tabIdx)
    };

    const pagerRef = useRef<PagerView>(null)
    const { heading, primary } = useDynamcicColors()


    return (
        <View style={tw`flex-grow bg-page-light rounded-2xl border-[0.4px] border-${primary} shadow-sm`}>
            {/* Tab Header */}
            <View style={[tw`flex-row border-b border-${primary}`, tabStyle]}>
                {tabs.map((tab, idx) => (
                    <TouchableOpacity
                        key={tab.key}
                        onPress={() => handleTabPress(idx)}
                        style={[
                            tw`px-6 py-3 items-center`,
                            activeTab === tab.key && tw`border-b-2 border-${primary}`,
                        ]}
                    >
                        <Text
                            style={[
                                tw`text-sm font-medium uppercase`,
                                activeTab === tab.key
                                    ? [tw`text-${primary}`, activeTabStyle]
                                    : [tw`text-paragraph-light`, inactiveTabStyle],
                            ]}
                        >
                            {tab.title}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Swipeable Content */}
            <PagerView
                style={tw`flex-1`}
                initialPage={activeIndex}
                onPageSelected={handlePageChange}
                ref={pagerRef}
            >
                {tabs.map((tab) => (
                    <View key={tab.key} style={tw`flex-grow`}>
                        {scrollEnabled ? (
                            <ScrollView
                                style={tw`flex-grow  `}
                                contentContainerStyle={tw`flex-grow`}
                                showsVerticalScrollIndicator={false}
                            >
                                {tab.content}
                            </ScrollView>
                        ) : (
                            tab.content
                        )}
                    </View>
                ))}
            </PagerView>
        </View>
    );
};

export default SwipeableTabs;
