import tw from '@/libs/twrnc';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';
import MessageSelectButtons from '@/modules/service-requests/components/message-select-buttons';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Field from './field';
import { usePrimaryColor } from '@/hooks/useThemeStyles';

interface InfoFeedbackProfileProps {
  providerId: string;
  leadId: string;
}

type TabType = 'info' | 'feedback';

const InfoFeedbackProfile: React.FC<InfoFeedbackProfileProps> = ({
  providerId,
  leadId,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('info');
  const { data: provider, isLoading, error } = usePublicProviderQuery(providerId);
  const primary = usePrimaryColor();

  if (isLoading) {
    return (
      <View style={tw`flex-1 rounded-2xl border border-${primary} p-4`}>
        <Text style={tw`text-center text-paragraph-light`}>Loading...</Text>
      </View>
    );
  }

  if (error || !provider) {
    return (
      <View style={tw`flex-1 rounded-2xl border border-${primary} p-4`}>
        <Text style={tw`text-center text-error`}>Failed to load provider</Text>
      </View>
    );
  }

  return (
    <View style={tw`flex-1 rounded-2xl border-[0.4px] border-${primary} shadow-sm`}>
      {/* Tab Header */}
      <View style={tw`container flex-row border-b border-${primary}`}>
        <TouchableOpacity
          onPress={() => setActiveTab('info')}
          style={[
            tw`flex-1 py-3 items-center`,
            activeTab === 'info' && tw`border-b-2 border-${primary}`,
          ]}
        >
          <Text
            style={[
              tw`text-sm flex-1 font-medium uppercase`,
              activeTab === 'info' ? tw`text-${primary}` : tw`text-paragraph-light`,
            ]}
          >
            Info
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('feedback')}
          style={[
            tw`flex-1 py-3 items-center upper`,
            activeTab === 'feedback' && tw`border-b-2 border-${primary}`,
          ]}
        >
          <Text
            style={[
              tw`text-sm font-medium uppercase`,
              activeTab === 'feedback' ? tw`text-${primary}` : tw`text-paragraph-light`,
            ]}
          >
            Feedback
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={tw`flex-1`}>
        {activeTab === 'info' ? (
          <>
          <View style={tw`container py-4 border-b-[0.5px] border-b-soft-light`}>
            <Field
              name="Completion Rate"
              value="88%"
              bold
            />
            {/* <Field
              name="30d Jobs Completed"
              value="8"
            /> */}
            <Field
              name="Jobs Completed"
              value="45"
            />
            <Field
              name="Avg. Response time"
              value="30mins"
            />
            </View>
            <View style={tw`container py-4`}>
            <Field
              name="Status"
              bold
              icon={provider.is_online?'disc':'moon'}
               valueStyle={tw.style(
                 provider.is_online?`text-${primary}`:'text-paragraph-light/50'
               )}
               iconColor={tw.color(provider.is_online?`${primary}`:'soft-light')}
              value={provider.is_online?'active':'away'}
            />
            <Field
              name="Provider Validity"
              value="Verified"
              icon="checkmark-circle"
              iconColor={tw.color('success')}
            />

<Field
              name="Verified By"
              value="BridgeX"
              icon="checkmark-circle"
              iconColor={tw.color('success')}
            />

            <Field
              name="Joined"
              value="118 day(s) ago"
            />
          </View>
          </>
        ) : (
          <View style={tw`container py-4`}>
            <Text style={tw`text-center text-paragraph-light`}>
              Feedback section coming soon...
            </Text>
          </View>
        )}
      </View>

      {/* Message and Select Buttons */}
      <View style={tw`mt-auto`}>
        <MessageSelectButtons
          leadId={leadId}
          providerId={providerId}
        />
      </View>
    </View>
);
};

export default InfoFeedbackProfile;
