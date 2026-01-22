import tw from '@/libs/twrnc';
import { useUserStore } from '@/store/user-store';
import { useLogoutAuthUser } from '@/modules/auth/hooks/useAuthUser';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const logoutMutation = useLogoutAuthUser();
  const profile = useUserStore(s => s.profile);

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
  };

  const menuItems = [
    {
      title: 'Personal Information',
      icon: 'person',
      onPress: () => router.push('/su/profile/edit'),
    },
    {
      title: 'Service History',
      icon: 'history',
      onPress: () => router.push('/su/activity'),
    },
    {
      title: 'Notifications',
      icon: 'notifications',
      onPress: () => router.push('/su/notifications'),
    },
    {
      title: 'Help & Support',
      icon: 'help',
      onPress: () => router.push('/su/support'),
    },
    {
      title: 'Logout',
      icon: 'logout',
      onPress: handleLogout,
      destructive: true,
    },
  ];

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      {/* Header */}
      <View style={tw`p-6 bg-primary`}>
        <Text style={tw`text-2xl font-bold text-white`}>Profile</Text>
        <Text style={tw`text-white/80`}>Manage your account settings</Text>
      </View>

      <ScrollView style={tw`flex-1`} contentContainerStyle={tw`pb-20`}>
        {/* User Info Card */}
        <View style={tw`bg-white rounded-2xl p-6 m-6 border border-soft-light`}>
          <View style={tw`flex-row items-center mb-4`}>
            <View style={tw`w-16 h-16 bg-primary/10 rounded-full items-center justify-center mr-4`}>
              <Text style={tw`text-2xl font-bold text-primary`}>
                {profile?.full_name?.charAt(0) || 'U'}
              </Text>
            </View>
            <View style={tw`flex-1`}>
              <Text style={tw`text-xl font-bold text-dark`}>
                {profile?.full_name || 'User'}
              </Text>
              <Text style={tw`text-gray-600`}>
                {profile?.email || 'user@example.com'}
              </Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={tw`bg-white rounded-2xl mx-6 border border-soft-light`}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              onPress={item.onPress}
              style={tw`flex-row items-center p-4 ${index < menuItems.length - 1 ? 'border-b border-gray-100' : ''
                }`}
            >
              <MaterialIcons
                name={item.icon as any}
                size={24}
                color={item.destructive ? tw.color('red-500') : tw.color('gray-600')}
                style={tw`mr-4`}
              />
              <Text
                style={tw`flex-1 text-base ${item.destructive ? 'text-red-500' : 'text-dark'
                  }`}
              >
                {item.title}
              </Text>
              <MaterialIcons
                name="chevron-right"
                size={24}
                color={tw.color('gray-400')}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
} 
