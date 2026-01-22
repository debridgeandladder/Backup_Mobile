import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import React from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { useCreateRequestMutation, useRequests } from '../hooks';
import { RequestCard } from './request-card';

interface RequestsListProps {
  filters?: {
    category?: string;
    budget?: { min: number; max: number };
    urgency?: 'low' | 'medium' | 'high';
  };
}

export const RequestsList = ({ filters }: RequestsListProps) => {
  const { theme } = useThemeStrs();
  const { data: requests, isLoading, error } = useRequests(filters);
  const createRequestMutation = useCreateRequestMutation();

  const handleCreateRequest = async (requestData: any) => {
    try {
      await createRequestMutation.mutateAsync(requestData);
      // Success handled by React Query
    } catch (error) {
      console.error('Failed to create request:', error);
    }
  };

  if (isLoading) {
    return (
      <View style={tw`flex-1 items-center justify-center`}>
        <ActivityIndicator size="large" color={tw.color(`primary-${theme}`)} />
        <Text style={tw`mt-2 text-sub-paragraph-${theme}`}>Loading requests...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={tw`flex-1 items-center justify-center`}>
        <Text style={tw`text-error-${theme}`}>Failed to load requests</Text>
      </View>
    );
  }

  if (!requests || requests.length === 0) {
    return (
      <View style={tw`flex-1 items-center justify-center`}>
        <Text style={tw`text-sub-paragraph-${theme}`}>No requests found</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={requests}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <RequestCard
          title={item.title}
          serviceTag={item.category}
          urgent={item.urgency === 'high'}
          totalProviders={10} // Mock data
          foundProviders={3} // Mock data
        />
      )}
      contentContainerStyle={tw`p-4 gap-4`}
      showsVerticalScrollIndicator={false}
    />
  );
};
