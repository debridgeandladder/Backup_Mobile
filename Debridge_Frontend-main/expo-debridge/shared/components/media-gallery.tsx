import { useDynamcicColors } from '@/hooks/useThemeStyles';
import tw from '@/libs/twrnc';
import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useRef, useState } from 'react';
import {
    Dimensions,
    Modal,
    Pressable,
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import PagerView from 'react-native-pager-view';
import { SafeAreaView } from 'react-native-safe-area-context';

interface MediaGalleryProps {
    images: string[];
    theme: string;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const MediaGallery: React.FC<MediaGalleryProps> = ({ images, theme }) => {
    const { heading, primary } = useDynamcicColors()
    const [modalVisible, setModalVisible] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const pagerRef = useRef<PagerView>(null);

    if (!images || images.length === 0) {
        return (
            <View style={tw`bg-card-${theme}/5 h-[156px] rounded-lg items-center justify-center`}>
                <MaterialIcons name="image" size={32} color={tw.color(`${primary}-${theme}`)} />
                <Text style={tw`text-${primary}-${theme}/50 mt-2`}>No media uploaded</Text>
            </View>
        );
    }

    const openModal = (imageUrl: string) => {
        const index = images.findIndex(img => img === imageUrl);
        setCurrentImageIndex(index >= 0 ? index : 0);
        setModalVisible(true);
    };

    const closeModal = () => {
        setModalVisible(false);
        setCurrentImageIndex(0);
    };

    const handlePageSelected = (e: any) => {
        setCurrentImageIndex(e.nativeEvent.position);
    };

    return (
        <>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={tw`px-2 py-2`}
                style={tw`bg-card-${theme}/5 rounded-lg`}
            >
                {images.map((imageUrl, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => openModal(imageUrl)}
                        style={tw`mr-3`}
                    >
                        <Image
                            source={{ uri: imageUrl }}
                            style={tw`w-32 h-32 rounded-lg`}
                            contentFit="cover"
                            transition={200}
                        />
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Full Screen Modal */}
            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={closeModal}
            >
                <StatusBar backgroundColor="rgba(0,0,0,0.9)" barStyle="light-content" />
                <View style={tw`flex-1 bg-black`}>
                    <SafeAreaView edges={{ bottom: 'maximum', top: 'maximum' }} style={tw`flex-1`}>
                        {/* Close Button */}
                        <TouchableOpacity
                            onPress={closeModal}
                            style={tw`absolute top-20 right-4 z-20 bg-black/70 rounded-full p-3`}
                        >
                            <MaterialIcons name="close" size={24} color="white" />
                        </TouchableOpacity>

                        {/* PagerView for swiping between images */}
                        <TouchableOpacity
                            style={tw`flex-1`}
                            activeOpacity={1}
                            onPress={closeModal}
                        >
                            <PagerView
                                ref={pagerRef}
                                style={tw`flex-1`}
                                initialPage={currentImageIndex}
                                onPageSelected={handlePageSelected}
                            >
                                {images.map((imageUrl, index) => (
                                    <Pressable key={index} style={tw`flex-1 items-center justify-center`}>
                                        <Image
                                            source={{ uri: imageUrl }}
                                            style={tw`w-full h-full`}
                                            contentFit="contain"
                                            transition={200}
                                        />
                                    </Pressable>
                                ))}
                            </PagerView>
                        </TouchableOpacity>

                        {/* Image Counter */}
                        {images.length > 1 && (
                            <View style={tw`absolute bottom-8 left-0 right-0 items-center`}>
                                <View style={tw`bg-black/70 px-4 py-2 rounded-full`}>
                                    <Text style={tw`text-white text-sm font-medium`}>
                                        {currentImageIndex + 1} / {images.length}
                                    </Text>
                                </View>
                            </View>
                        )}
                    </SafeAreaView>
                </View>
            </Modal>
        </>
    );
};
