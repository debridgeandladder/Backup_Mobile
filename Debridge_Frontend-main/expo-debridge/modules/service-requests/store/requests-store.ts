import { create } from 'zustand';
import { Lead, LeadCreateInput, LeadStatus } from '../types/request';

interface LeadsState {
  leads: Lead[];
  activeLeads: Lead[];
  isLoading: boolean;
  createLead: (leadData: LeadCreateInput) => Promise<void>;
  fetchUserLeads: (userId: string) => Promise<void>;
  updateLeadStatus: (leadId: string, status: LeadStatus) => Promise<void>;
  clearLeads: () => void;
}

export const useLeadsStore = create<LeadsState>((set, get) => ({
  leads: [],
  activeLeads: [],
  isLoading: false,

  createLead: async (leadData: LeadCreateInput) => {
    set({ isLoading: true });
    try {
      // TODO: Replace with actual API call
      const newLead: Lead = {
        id: Date.now().toString(),
        ...leadData,
        status: 'open',
        purchasedBy: [],
        userId: 'current-user-id', // TODO: Get from auth context
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      set(state => ({
        leads: [newLead, ...state.leads],
        activeLeads: [newLead, ...state.activeLeads],
      }));
    } catch (error) {
      console.error('Failed to create lead:', error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  fetchUserLeads: async (userId: string) => {
    set({ isLoading: true });
    try {
      // TODO: Replace with actual API call
      const mockLeads: Lead[] = [
        {
          id: '1',
          userId,
          title: 'Need a plumber for bathroom repair - urgent service required',
          description: 'Bathroom sink is clogged and water is backing up. Need immediate assistance.',
          budget: 150,
          urgency: 'high',
          category: 'Plumbing',
          tags: ['urgent', 'weekend', 'emergency'],
          location: {
            address: '123 Main St, Accra, Ghana',
            coordinates: {
              latitude: 0,
              longitude: 0,
            },
          },
          status: 'open',
          purchasedBy: [],
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          updatedAt: new Date(),
        },
      ];

      set({
        leads: mockLeads,
        activeLeads: mockLeads.filter(lead => lead.status === 'open'),
      });
    } catch (error) {
      console.error('Failed to fetch leads:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  updateLeadStatus: async (leadId: string, status: LeadStatus) => {
    set(state => ({
      leads: state.leads.map(lead =>
        lead.id === leadId ? { ...lead, status, updatedAt: new Date() } : lead
      ),
      activeLeads: state.leads
        .filter(lead => lead.status === 'open')
        .map(lead =>
          lead.id === leadId ? { ...lead, status, updatedAt: new Date() } : lead
        ),
    }));
  },

  clearLeads: () => set({ leads: [], activeLeads: [] }),
})); 
