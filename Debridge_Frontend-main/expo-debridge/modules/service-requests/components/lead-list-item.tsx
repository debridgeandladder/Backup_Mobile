import { SPLeadCardShimmer } from '@/components';
import { Lead } from '@/modules/service-requests';
import React from 'react';
import { SPLeadCard } from './sp-leads-list-item-components';

export interface LeadPageConfig {
  key: string;
  label: string;
  title: string;
  description: string;
  loading: boolean;
  error?: string;
  list?: Lead[];
  refetch?: () => Promise<any>;
  render?: (item: Lead) => React.ReactNode;
}

export interface LeadListItemProps {
  item: Lead | null;
  index: number;
  isLoading: boolean;
  page: LeadPageConfig;
}

export default function LeadListItem({
  item,
  index,
  isLoading,
  page,
}: LeadListItemProps): React.ReactElement {
  if (isLoading || !item) {
    return <SPLeadCardShimmer key={index} index={index} />;
  }

  if (page.render) {
    return <>{page.render(item)}</>;
  }

  return (
    <SPLeadCard
      key={item?.id}
      lead={item}
    //matchedCount={Math.floor(Math.random() * 4) + 1}
    //totalProviders={4}
    />
  );
}
