import tw from '@/libs/twrnc';
import React from 'react';
import PagerView from 'react-native-pager-view';
import { LeadPageConfig } from './lead-list-item';
import LeadsFlatList from './leads-flat-list';

export interface LeadsPagerProps {

  actionButtonText?: string;
  actionButtonOnPress?: () => void;
  leadPages: LeadPageConfig[];
  activeTab: string;
  onPageSelected: (event: any) => void;
  scrollHandler: (event: any) => void;
  pagerRef: React.RefObject<PagerView | null>;
}

export default function LeadsPager({
  leadPages,
  activeTab,
  onPageSelected,
  scrollHandler,
  pagerRef,
  actionButtonText,
  actionButtonOnPress,
}: LeadsPagerProps): React.ReactElement {
  const activeTabIndex = leadPages.findIndex((p) => p.key === activeTab);

  return (
    <PagerView
      ref={pagerRef}
      style={tw`flex-1 mt-1`}
      initialPage={activeTabIndex}
      onPageSelected={onPageSelected}
    >
      {leadPages.map((page) => (
        <LeadsFlatList
          key={page.key}
          page={page}
          activeTab={activeTab}
          scrollHandler={scrollHandler}
          actionButtonText={actionButtonText}
          actionButtonOnPress={actionButtonOnPress}
        />
      ))}
    </PagerView>
  );
}
