import BgGradient from '@/components/bg-gradient';
import tw from '@/libs/twrnc';
import { useActiveProviderLeads } from '@/modules/service-requests/hooks';
import { SPJobCard } from '@/modules/service-requests/components';

import { useThemeStr, useUserStore } from '@/store';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from 'react-native';

export default function JobsScreen() {
  const theme = useThemeStr();
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: jobs,
    isLoading,
    error,
    refetch,
  } = useActiveProviderLeads();

  const user = useUserStore(s => s.profile)
  // Filter to only show active/ongoing jobs
  const activeJobs = jobs?.filter(job => job.awarded_provider_id === user?.id)

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } catch (error) {
      console.error('Error refreshing jobs:', error);
    } finally {
      setRefreshing(false);
    }
  };

  if (isLoading) {
    return (
      <View style={tw`flex-1 bg-page-${theme} items-center justify-center`}>
        <BgGradient />
        <ActivityIndicator size="large" color={tw.color('primary')} />
        <Text style={tw`text-sub-paragraph-${theme} mt-4`}>Loading jobs...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={tw`flex-1 bg-page-${theme} items-center justify-center px-6`}>
        <BgGradient />
        <Ionicons name="alert-circle-outline" size={64} color={tw.color('primary')} />
        <Text style={tw`text-paragraph-${theme} text-center mt-4 text-lg font-semibold`}>
          Failed to load jobs
        </Text>
        <Text style={tw`text-sub-paragraph-${theme} text-center mt-2`}>
          {error.message}
        </Text>
      </View>
    );
  }

  return (
    <View style={tw`flex-1 bg-page-${theme}`}>
      <BgGradient />

      <FlatList
        data={activeJobs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={tw`px-4 py-6`}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={tw.color('primary')}
            colors={[tw.color('primary')!]}
            progressViewOffset={80}
          />
        }
        renderItem={({ item }) => <SPJobCard lead={item} />}
        ListHeaderComponent={
          <View style={tw`mb-4`}>
            <Text style={tw`text-2xl font-bold text-heading-${theme} mb-1`}>
              Ongoing Jobs
            </Text>
            <Text style={tw`text-sm text-sub-paragraph-${theme}`}>
              {activeJobs?.length || 0} active {activeJobs?.length === 1 ? 'job' : 'jobs'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={tw`items-center justify-center py-20`}>
            <Ionicons
              name="briefcase-outline"
              size={80}
              color={tw.color(`text-sub-paragraph-${theme}/30`)}
            />
            <Text style={tw`text-paragraph-${theme} text-center mt-6 text-lg font-semibold`}>
              No Active Jobs
            </Text>
            <Text style={tw`text-sub-paragraph-${theme} text-center mt-2 px-8`}>
              You don't have any ongoing jobs at the moment.{'\n'}
              Browse leads to get started!
            </Text>
          </View>
        }
      />
    </View>
  );
}
