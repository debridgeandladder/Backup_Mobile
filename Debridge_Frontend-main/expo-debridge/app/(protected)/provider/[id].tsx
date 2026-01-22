import { SwipeableTabs } from '@/components';
import BgGradient from '@/components/bg-gradient';
import { log } from '@/libs';
import tw from '@/libs/twrnc';
import { useChatRoom } from '@/modules/chat/hooks/useChatQueries';
import {
  FeedbackProfile,
  JobCompletionProfile,
  StatusProfile
} from '@/modules/profile';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';
import { useProviderServiceTags } from '@/modules/profile/hooks/useServiceTags';
import { useProviderRatings } from '@/modules/ratings/hooks';
import { MessageSelectButtons, ProfileCard } from '@/modules/service-requests/components';
import { useDropActiveLead } from '@/store/active-lead-store';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const ProviderProfilePage = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { leadId } = useLocalSearchParams<{ leadId: string }>()
  const sTags = useProviderServiceTags(id)


  useDropActiveLead()
  const providerDetails = usePublicProviderQuery(id)
  log("PROFILE [id].tsx", { leadId, id, providerDetails, STAGS: sTags.data })
  const existingChatRoom = useChatRoom(leadId, providerDetails.data?.user_id!).data?.room_id

  const feedbackCount = useProviderRatings(id).data?.length || 0
  const tabs = [
    {
      key: 'info',
      title: 'Info',
      content: (
        <View style={tw`p-4`}>
          <JobCompletionProfile providerId={id} />
          <StatusProfile providerId={id} />
        </View>
      ),
    },
    {
      key: 'feedback',
      title: 'Feedback(' + feedbackCount + ')',
      content: (
        <View style={tw`p-4`}>
          <FeedbackProfile providerId={id} />
        </View>
      ),
    },
  ];

  const serviceTag = sTags.data?.at(0)?.name
  const isProviderVerified = providerDetails.data?.isverified || false

  return (
    <View style={tw`flex-1 p-2`}>
      <BgGradient
        from={tw.color('primary')}
        to={tw.color('light')}
      />
      <SafeAreaView
        edges={{ top: 'off', bottom: 'maximum' }}
        style={tw`bg-page-light shadow-xl rounded-3xl rounded-tr-2 pt-3 container gap-4 flex-1 `}
      >
        <ScrollView style={tw`flex-1`} contentContainerStyle={tw`flex-grow gap-3 py-3`}>
          <ProfileCard
            profile_image_url={providerDetails?.data?.user.profile_image_url}
            bio={providerDetails.data?.bio}
            rating={Number(providerDetails.data?.rating_percentage)}
            service={serviceTag}
            fullName={providerDetails.data?.user.full_name}
            isverified={isProviderVerified}
          />
          <SwipeableTabs tabs={tabs} scrollEnabled={false} />
        </ScrollView>
        {leadId &&
          <MessageSelectButtons
            leadId={leadId}
            providerId={id}
            room_id={existingChatRoom}
          />
        }
      </SafeAreaView>
    </View>
  );
};

export default ProviderProfilePage;
