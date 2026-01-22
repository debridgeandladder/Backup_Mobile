import tw from '@/libs/twrnc';
import { useProviderRatings } from '@/modules/ratings/hooks';
import { FeedbackListItem } from '@/modules/service-requests/components/feedback-list-item';
import BigIconText from '@/components/big-icon-text';
import React from 'react';
import { View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { stackDataItem } from 'react-native-gifted-charts';

interface FeedbackProfileProps {
    providerId: string;
}

const FeedbackProfile: React.FC<FeedbackProfileProps> = ({
    providerId,
}) => {
    const { data: feedback } = useProviderRatings(providerId)

    return (
        <View style={tw`py-4`}>
            <FlatList
                data={feedback}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (item && <FeedbackListItem {...item} />)}
                ListEmptyComponent={
                    <BigIconText
                        icon="star-outline"
                        text="No feedback yet"
                        iconSize={48}
                    />
                }
            />
        </View>
    );
};

export default FeedbackProfile;
