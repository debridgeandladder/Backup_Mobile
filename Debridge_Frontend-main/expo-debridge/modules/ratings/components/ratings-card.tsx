import { Avatar, Button, TextInputField } from '@/components';
import BridgexLogoSmall from '@/components/bridgex-logo-small';
import useFormSubmit from '@/hooks/useFormSubmit';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';
import { useServiceTagById } from '@/modules/profile/hooks/useServiceTags';
import { useLead } from '@/modules/service-requests/hooks/provider-lead-hooks';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import React, { useState } from 'react';
import { View, Text, Modal, ActivityIndicator, TouchableOpacity as RNTouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useCreateRating } from '../hooks';
import { create } from 'twrnc';
import { useUserStore } from '@/store';
import z from 'zod';
import InputErrorText from '@/components/input-error-text';
import { extractAxiosError, extractZodError } from '@/utils';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import tw from '@/libs/twrnc';
import { PAGES } from '@/consts/pages';
import { useRouter } from 'expo-router';
import { ScrollView } from 'react-native-gesture-handler';

const TouchableOpacity = Animated.createAnimatedComponent(RNTouchableOpacity);
interface RatingsCardProps {
  // Define props as needed
  provider_id: string;
  lead_id: string;
  visible: boolean;
  onClose: () => void;
}

const RatingsCard: React.FC<RatingsCardProps> = ({ visible, provider_id, lead_id, onClose }: RatingsCardProps) => {

  const { data: providerProfile, isLoading: providerProfileLoading } = usePublicProviderQuery(provider_id);
  const { data: lead } = useLead(lead_id);
  const { data: serviceTag } = useServiceTagById(lead?.service_tag_id || '');

  const profile = useUserStore(s => s.profile);

  const createRating = useCreateRating();
  const router = useRouter();
  const { control, onSubmit, isLoading, setValue, watch, errors } = useFormSubmit({
    defaultValues: {
      rating: 0,
      comment: "",
    },
    schema: z.object({
      rating: z.number({ required_error: 'Please select a rating' }).min(1, 'Please select a rating').max(5, 'Max rating error'),
      comment: z.string().optional(),
    }),
    onValid: async (data) => {
      console.log('ValidRating', data);
      await createRating.mutateAsync({
        provider_id,
        lead_id,
        user_id: profile?.id!,
        stars: data.rating,
        comment: data.comment,
      }).then(() => {
        router.push(PAGES.HOME);
      }).catch(e => {
        console.log("ERROR", e);
      });

    },
  });
  const ratingVal = watch('rating');
  const rate = (rating: number) => {
    //console.log("rate", rating);
    setValue("rating", rating);
  }

  const errText = extractZodError(errors, '')
    || (createRating.isError && 'An Error occurred while saving your rating');

  const isRatingLoading = createRating.isPending;

  //visible = true;
  return (
    <Modal visible={visible} transparent={true} >

      <KeyboardAvoidingView
        style={tw`flex-1`}
        behavior="padding"
      //keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 20}
      >
        <ScrollView contentContainerStyle={tw` flex-1 w-full h-full items-center justify-center`}>
          <TouchableOpacity onPress={onClose} style={tw`absolute flex-1 w-full h-full`}>
            <BlurView style={tw`flex-1 w-full h-full`} intensity={40} experimentalBlurMethod='dimezisBlurView' tint="dark" />
          </TouchableOpacity> 
          <Animated.View entering={ZoomIn} style={tw`border border-primary/50 min-w-[293px] w-[80%] bg-[#E5F9EE] rounded-3xl p-2 shadow-lg`}>
            <BridgexLogoSmall light style={tw`scale-80 -mt-2`} />
            {providerProfileLoading || !providerProfile ? (
              <ActivityIndicator size="large" color={tw.color("primary")} />
            ) : (
              <View style={tw` items-center justify-between`}>
                <Avatar
                  style={tw`-mb-[30px] z-10 border-[8px] border-white rounded-full shadow-lg`}
                  size={'3xl'}
                  photoUrl={providerProfile.user.profile_image_url}
                  firstname={providerProfile.user.full_name}
                />
                <View style={tw`bg-page-light w-full centered rounded-3xl p-5 border border-primary/10`}>
                  <Text style={tw`text-base mt-6 font-bold text-heading-light`}>Rate {providerProfile.user.full_name}</Text>

                  {serviceTag && (
                    <Text style={tw`text-sm font-medium text-paragraph-light mt-1`}>
                      Rate {providerProfile.user.full_name.split(' ')[0]}'s service on your last {serviceTag.name} job?
                    </Text>
                  )}

                  <View style={tw`centered flex relative flex-row gap-2 mt-4 mb-12`}>
                    {Array(5).fill(0).map((_, i) => (
                      <TouchableOpacity
                        entering={ZoomIn.delay(200 + 100 * Math.sqrt(i)).duration(200)}
                        onPress={() => rate(i + 1)}
                        key={i}
                      >
                        <Ionicons
                          name={ratingVal >= (i + 1) ? 'star' : 'star-outline'}
                          size={32}
                          color={tw.color('primary')}
                        />

                      </TouchableOpacity>
                    ))}

                    <Animated.View entering={FadeIn.delay(500)} style={[tw`absolute bottom-0 top-0 w-full `, { pointerEvents: 'none' }]}>
                      <Text style={tw`absolute left-[20px] top-full text-xs  font-semibold text-heading-light`}>Good</Text>
                      <Text style={tw`absolute text-xs right-[-0px] top-full font-semibold text-heading-light`}>Excellent</Text>
                    </Animated.View>
                  </View>
                  <TextInputField
                    multiline={true}
                    numberOfLines={4}
                    control={control}
                    name='comment'
                    label='Comment'
                    style={tw`border-primary w-full min-w-full max-w-full text-sm`}
                  />
                  <InputErrorText>{errText}</InputErrorText>
                  <View style={tw`w-full pb-3 px-5`}>
                    <Button
                      loading={isRatingLoading}
                      text='Submit'
                      style={tw`mt-4 ${!isRatingLoading ? 'w-full' : ''} text-center centered`}
                      textStyle={tw`mx-auto`}
                      pill
                      type='primary'
                      small
                      onPress={onSubmit}
                    />
                  </View>
                </View>
              </View>
            )}
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default RatingsCard;
