import tw from '@/libs/twrnc';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const supportOptions = [
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    description: 'Find answers to common questions',
    icon: 'help-outline',
    onPress: () => {}
  },
  {
    id: 'contact',
    title: 'Contact Support',
    description: 'Get in touch with our support team',
    icon: 'support-agent',
    onPress: () => {}
  },
  {
    id: 'feedback',
    title: 'Send Feedback',
    description: 'Help us improve our service',
    icon: 'feedback',
    onPress: () => {}
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    description: 'Read our terms and conditions',
    icon: 'description',
    onPress: () => {}
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    description: 'Learn about our privacy practices',
    icon: 'privacy-tip',
    onPress: () => {}
  }
];

export default function SupportScreen() {
  const router = useRouter();

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      {/* Header */}
      <View style={tw`p-6 bg-primary`}>
        <Text style={tw`text-2xl font-bold text-white`}>Help & Support</Text>
        <Text style={tw`text-white/80`}>We're here to help you</Text>
      </View>

      <ScrollView style={tw`flex-1`} contentContainerStyle={tw`pb-20`}>
        <View style={tw`p-6`}>
          {/* Support Options */}
          <View style={tw`bg-white rounded-2xl border border-soft`}>
            {supportOptions.map((option, index) => (
              <TouchableOpacity
                key={option.id}
                onPress={option.onPress}
                style={tw`flex-row items-center p-4 ${
                  index < supportOptions.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <View style={tw`w-12 h-12 bg-primary/10 rounded-full items-center justify-center mr-4`}>
                  <MaterialIcons name={option.icon as any} size={24} color={tw.color('primary')} />
                </View>
                <View style={tw`flex-1`}>
                  <Text style={tw`text-base font-medium text-dark`}>{option.title}</Text>
                  <Text style={tw`text-sm text-gray-600`}>{option.description}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color={tw.color('gray-400')} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Contact Info */}
          <View style={tw`mt-6 bg-white rounded-2xl p-6 border border-soft`}>
            <Text style={tw`text-lg font-bold text-dark mb-4`}>Contact Information</Text>
            <View style={tw`gap-3`}>
              <View style={tw`flex-row items-center`}>
                <MaterialIcons name="email" size={20} color={tw.color('primary')} style={tw`mr-3`} />
                <Text style={tw`text-gray-600`}>support@debridge.com</Text>
              </View>
              <View style={tw`flex-row items-center`}>
                <MaterialIcons name="phone" size={20} color={tw.color('primary')} style={tw`mr-3`} />
                <Text style={tw`text-gray-600`}>+1 (555) 123-4567</Text>
              </View>
              <View style={tw`flex-row items-center`}>
                <MaterialIcons name="schedule" size={20} color={tw.color('primary')} style={tw`mr-3`} />
                <Text style={tw`text-gray-600`}>24/7 Support Available</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
} 
