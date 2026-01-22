import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import tw from '@/libs/twrnc';
import { useAvailableLeads } from '@/modules/service-requests/hooks/provider-lead-hooks';
import { SPLeadCard } from '@/modules/service-requests/components/sp-leads-list-item-components/SPLeadCard';
import SearchInput from '@/components/search-input';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { PAGES } from '@/consts/pages';
import { useDynamcicColors } from '@/hooks/useThemeStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SPLeadCardShimmer } from '@/components/sp-lead-card-shimmer';
import BigIconText from '@/components/big-icon-text';

const SearchLeadsPage = () => {
  const [search, setSearch] = useState('');

  const { data: leads, isLoading } = useAvailableLeads(search ? {
    search,
  } : undefined);

  const filteredLeads = leads?.filter(lead => lead.status !== 'expired') || [];

  const handleSearch = (query: string) => {
    setSearch(query);
  };
  const { primary } = useDynamcicColors();

  const data = isLoading ? Array(5).fill(null) : filteredLeads;

  console.log("SEARCH LEEDS", { data, leads, filteredLeads })

  return (
    <SafeAreaView style={tw`flex-1`}>
      <View style={tw`flex-1 bg-page-light`}>
        <FlatList
          data={data}
          keyExtractor={(item, index) => item?.id || `loading-${index}`}
          renderItem={({ item, index }) => {
            if (isLoading) {
              return <SPLeadCardShimmer />;
            }
            return <SPLeadCard lead={item} />;
          }}
          contentContainerStyle={tw`container`}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={() => (
            <View style={tw`gap-4 py-2`}>
              <SearchInput
                placeholder="Search leads..."
                onSearch={handleSearch}
              />
              {search && <Text style={tw`text-base text-paragraph-light font-normal`}>Search results for "{search}"</Text>}
            </View>

          )}
          ListEmptyComponent={
            !isLoading ? (
              <BigIconText
                icon="search-outline"
                text={search ? "No leads found matching your search." : "Search for leads to see them here."}
                iconSize={72}
              />
            ) : null
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default SearchLeadsPage;
