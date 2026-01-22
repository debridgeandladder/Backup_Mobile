import CustomBottomSheetModal from '@/components/custom-bottom-sheet-modal';
import tw from '@/libs/twrnc';
import { useAllServiceTags, useSetProviderTags } from '@/modules/profile/hooks/useServiceTags';
import { useLoadingOverlayStore, usePromptOverlayStore } from '@/store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React, { useCallback } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function ServiceTagSelector({ visible, onClose }: Props) {
  const { show: showLoading, hide: hideLoading } = useLoadingOverlayStore();
  const { show: showPrompt } = usePromptOverlayStore();
  const setProviderTags = useSetProviderTags();

  const { data: tags = [], isLoading } =useAllServiceTags()

  const handleSelect = useCallback(async (tagId: string) => {
    try {
      showLoading('Updating your service category...');
      await setProviderTags.mutateAsync([tagId]);
      onClose();
    } catch (e) {
      showPrompt(
        'Error',
        'Failed to update service category. Please try again.',
        [{ text: 'OK', style: 'default' }],
        'error'
      );
    } finally {
      hideLoading();
    }
  }, [hideLoading, onClose, setProviderTags, showLoading, showPrompt]);

  return (
    <CustomBottomSheetModal
      visible={visible}
      onClose={onClose}
      heading="Select Service Category"
      snapPoints={['50%', '80%']}
    >
      {isLoading ? (
        <View style={tw`py-10 items-center`}>
          <Text style={tw`text-paragraph-light`}>Loading categories...</Text>
        </View>
      ) : (
        <BottomSheetFlatList
          data={tags}
          keyExtractor={(item: any) => item.id}
          contentContainerStyle={tw`pb-6`}
          renderItem={({ item }: { item: any }) => (
            <TouchableOpacity
              onPress={() => handleSelect(item.id)}
              style={tw`px-4 py-4 border-t-[0.5px]  border-sub-paragraph-light/50`}
            >
              <Text style={tw`text-base text-paragraph-light font-normal`}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </CustomBottomSheetModal>
  );
}
