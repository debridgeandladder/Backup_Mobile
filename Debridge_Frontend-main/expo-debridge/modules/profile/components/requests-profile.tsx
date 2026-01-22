import tw from '@/libs/twrnc';
import React from 'react';
import { View } from 'react-native';
import Field from './field';

interface RequestsProfileProps {
    userId: string;
}

const RequestsProfile: React.FC<RequestsProfileProps> = ({
    userId,
}) => {
    // TODO: Replace with actual data fetching hook
    // For now using mock data
    const mockData = {
        totalRequests: 23,
        completed: 18,
        cancelled: 3,
        providersFound: 45,
    };

    return (
        <View style={tw`container py-4 border-b-[0.5px] border-b-soft-light`}>
            <Field
                name="Total Requests Created"
                value={mockData.totalRequests.toString()}
                bold
            />
            <Field
                name="Requests Completed"
                value={mockData.completed.toString()}
            />
            <Field
                name="Requests Cancelled"
                value={mockData.cancelled.toString()}
            />
            <Field
                name="Providers Found"
                value={mockData.providersFound.toString()}
            />
        </View>
    );
};

export default RequestsProfile;
