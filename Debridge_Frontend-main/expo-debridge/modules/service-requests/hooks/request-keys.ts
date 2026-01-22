import { RequestFilters } from '../types';

export const requestKeys = {
    all: ['requests'] as const,
    lists: () => [...requestKeys.all, 'list'] as const,
    list: (filters: RequestFilters) => [...requestKeys.lists(), filters] as const,
    details: () => [...requestKeys.all, 'detail'] as const,
    detail: (id: string) => [...requestKeys.details(), id] as const,
    nearbyRequests: () => [...requestKeys.lists(), 'nearbyRequests'] as const,
    leads: () => [...requestKeys.lists(), 'leads'] as const,
    purchasedLeads: () => [...requestKeys.lists(), 'purchasedLeads'] as const,
    myRequests: () => [...requestKeys.lists(), 'myRequests'] as const,
    requestParticipants: () => [...requestKeys.all, 'requestParticipants'] as const,
    requestParticipantsForLead: (id: string) => [...requestKeys.requestParticipants(), id] as const,
    activeUserLeads: () => [...requestKeys.all, 'activeUserLeads'] as const,
    activeProviderLeads: () => [...requestKeys.all, 'activeProviderLeads'] as const,
    oldLeads: () => [...requestKeys.lists(), 'old'] as const,
    awardedOngoingLeads: () => [...requestKeys.lists(), 'awardedOngoing'] as const,
};


