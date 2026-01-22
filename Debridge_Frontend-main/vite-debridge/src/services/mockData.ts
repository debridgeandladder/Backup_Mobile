import { User, Lead, Transaction, ServiceTag, DashboardStats, Activity } from '../types';

// Mock data generators
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'user',
    status: 'active',
    lastLogin: new Date('2024-01-15T10:30:00Z'),
    kycStatus: 'approved',
    createdAt: new Date('2023-12-01T08:00:00Z'),
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: '2',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@example.com',
    role: 'provider',
    status: 'active',
    lastLogin: new Date('2024-01-14T15:45:00Z'),
    kycStatus: 'pending',
    createdAt: new Date('2023-11-15T12:30:00Z'),
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    role: 'user',
    status: 'inactive',
    lastLogin: new Date('2024-01-10T09:15:00Z'),
    kycStatus: 'rejected',
    createdAt: new Date('2023-10-20T16:45:00Z'),
    avatar: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?w=100&h=100&fit=crop&crop=face',
  },
];

export const mockLeads: Lead[] = [
  {
    id: '1',
    title: 'Website Development for E-commerce',
    description: 'Need a modern e-commerce website with payment integration',
    requester: 'Tech Solutions Inc.',
    status: 'pending',
    location: 'New York, NY',
    budget: 5000,
    tags: ['Web Development', 'E-commerce', 'React'],
    createdAt: new Date('2024-01-15T09:00:00Z'),
    expiresAt: new Date('2024-02-15T09:00:00Z'),
  },
  {
    id: '2',
    title: 'Mobile App UI/UX Design',
    description: 'Looking for a designer to create modern mobile app interface',
    requester: 'StartupXYZ',
    status: 'approved',
    location: 'San Francisco, CA',
    budget: 3000,
    tags: ['UI/UX', 'Mobile Design', 'Figma'],
    createdAt: new Date('2024-01-14T11:30:00Z'),
    expiresAt: new Date('2024-02-14T11:30:00Z'),
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    user: 'John Doe',
    amount: 1500.00,
    status: 'completed',
    type: 'deposit',
    date: new Date('2024-01-15T14:30:00Z'),
    currency: 'USD',
  },
  {
    id: '2',
    user: 'Sarah Wilson',
    amount: 750.50,
    status: 'pending',
    type: 'withdrawal',
    date: new Date('2024-01-15T12:15:00Z'),
    currency: 'USD',
  },
  {
    id: '3',
    user: 'Mike Johnson',
    amount: 25.00,
    status: 'failed',
    type: 'fee',
    date: new Date('2024-01-14T16:45:00Z'),
    currency: 'USD',
  },
];

export const mockServiceTags: ServiceTag[] = [
  { id: '1', name: 'Web Development', color: '#3B82F6', count: 45 },
  { id: '2', name: 'Mobile Design', color: '#10B981', count: 32 },
  { id: '3', name: 'UI/UX', color: '#F59E0B', count: 28 },
  { id: '4', name: 'Data Science', color: '#8B5CF6', count: 15 },
  { id: '5', name: 'Marketing', color: '#EF4444', count: 22 },
];

export const mockDashboardStats: DashboardStats = {
  totalUsers: 1247,
  totalLeads: 89,
  activeProviders: 234,
  totalTransactions: 5687,
  revenueToday: 12450.75,
  revenueWeek: 87230.50,
  revenueMonth: 342890.25,
};

export const mockRecentActivity: Activity[] = [
  {
    id: '1',
    type: 'user_registered',
    description: 'New user John Doe registered',
    timestamp: new Date('2024-01-15T10:30:00Z'),
    user: 'John Doe',
  },
  {
    id: '2',
    type: 'lead_created',
    description: 'New lead "Website Development" created',
    timestamp: new Date('2024-01-15T09:00:00Z'),
  },
  {
    id: '3',
    type: 'transaction_completed',
    description: 'Transaction of $1,500 completed',
    timestamp: new Date('2024-01-14T16:45:00Z'),
    user: 'Sarah Wilson',
  },
];

export const mockChartData = [
  { name: 'Jan', value: 4000, date: '2024-01-01' },
  { name: 'Feb', value: 3000, date: '2024-02-01' },
  { name: 'Mar', value: 5000, date: '2024-03-01' },
  { name: 'Apr', value: 4500, date: '2024-04-01' },
  { name: 'May', value: 6000, date: '2024-05-01' },
  { name: 'Jun', value: 5500, date: '2024-06-01' },
];