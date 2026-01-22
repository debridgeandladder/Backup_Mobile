import tw from '@/libs/twrnc';
import { useThemeStore } from '@/store';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import { BackHandler, Modal, Text, TouchableOpacity, View } from 'react-native';

export default function BoughtLeadScreen({ visible, handleProceed }) {
  const { leadId } = useLocalSearchParams();
  const router = useRouter();
  const theme = useThemeStore((s) => s.theme);

  return (
    <Modal
      visible={visible}
      animationType='slide'

    >
      <View style={tw`bg-primary-${theme} flex-1 items-center justify-center px-8`}>
        <View style={tw`items-center`}>
          {/* Congratulations Text */}
          <Text style={tw`font-extrabold text-white text-xl text-center mb-4`}>
            Congratulations 🎉
          </Text>

          {/* Subtitle */}
          <Text style={tw`font-normal text-base text-white text-center mb-12`}>
            You unlocked this lead successfully.
          </Text>

          {/* Proceed Button */}
          <TouchableOpacity
            style={tw`bg-white px-8 py-4 rounded-full`}
            onPress={handleProceed}
          >
            <Text style={tw`text-primary-${theme} font-semibold text-lg`}>
              Proceed
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
