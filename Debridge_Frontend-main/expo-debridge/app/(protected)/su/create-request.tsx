import { Button } from '@/components';
import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { useUserStore } from '@/store/user-store';
import { AuthLayout } from '@/modules/auth/components';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import PagerView from 'react-native-pager-view';
import { z } from 'zod';

const createLeadSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  serviceType: z.string().min(1, 'Please select a service type'),
  serviceTags: z.array(z.string()).min(1, 'Add at least one service tag'),
});

const serviceTypes = [
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Carpentry',
  'Painting',
  'Gardening',
  'Moving',
  'Repairs',
  'Other',
];

const serviceTags = [
  { value: 'urgent', label: 'Urgent' },
  { value: 'weekend', label: 'Weekend' },
  { value: 'emergency', label: 'Emergency' },
  { value: 'same-day', label: 'Same Day' },
  { value: 'budget-friendly', label: 'Budget Friendly' },
  { value: 'experienced', label: 'Experienced' },
  { value: 'licensed', label: 'Licensed' },
  { value: 'insured', label: 'Insured' },
];

const questions = [
  {
    name: "serviceType",
    question: "What type of service are you looking for?",
    options: [
      "Plumbing",
      "Gardening",
      "Electrical & Wiring",
      "Painting",
      "Carpentry",
      "Cleaning",
      "Moving",
      "Repairs",
      "Other"
    ]
  },
  {
    name: "environment",
    question: "At what environment do you need the service?",
    options: [
      "Home",
      "Office",
      "Farm",
      "Industrial space"
    ]
  },
  {
    name: "urgency",
    question: "Is this an urgent situation?",
    options: [
      "Yes",
      "No"
    ]
  },
  {
    name: "description",
    question: "Briefly describe the situation in the box below.",
  }
];

interface FormData {
  [key: string]: string;
}

export default function CreateRequestScreen() {
  const router = useRouter();
  const userProfile = useUserStore((s) => s.profile);
  const { theme, theme3 } = useThemeStrs();

  const [data, setData] = useState<FormData>({});
  const [currentPage, setCurrentPage] = useState(0);
  const pagerRef = useRef<PagerView>(null);
  const width = useWindowDimensions().width;

  const setAnswerForQuestion = (questionName: string, answer: string) => {
    setData((prev) => ({
      ...prev,
      [questionName]: answer
    }));
  };

  const isCurrentPageValid = () => {
    const currentQuestion = questions[currentPage];
    if (!currentQuestion) return false;

    const currentValue = data[currentQuestion.name];

    if (currentQuestion.name === 'description') {
      return currentValue && currentValue.trim().length >= 10;
    }

    return currentValue && currentValue.trim().length > 0;
  };

  const isAllPagesValid = () => {
    return questions.every(question => {
      const value = data[question.name];
      if (question.name === 'description') {
        return value && value.trim().length >= 10;
      }
      return value && value.trim().length > 0;
    });
  };

  const handleNextPressed = () => {
    if (isCurrentPageValid() && currentPage < questions.length - 1 || true) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      pagerRef.current?.setPage(nextPage);
    } else { }
  };

  const handleBackPressed = () => {
    if (currentPage > 0) {
      const prevPage = currentPage - 1;
      setCurrentPage(prevPage);
      pagerRef.current?.setPage(prevPage);
    } else {
      router.back();
    }
  };

  const handlePageSelected = (event: any) => {
    const newPage = event.nativeEvent.position;
    setCurrentPage(newPage);
  };

  const handleSubmit = () => {
    // Validate all data before submission
    if (isAllPagesValid()) {
      console.log('Submitting form data:', data);
      // TODO: Implement actual submission logic
      // For now, just show success and go back
      router.back();
    }
  };

  const renderQuestionContent = (question: any, index: number) => {
    if (question.name === 'description') {
      return (
        <>
          <TextInput
            placeholder="Title for your request..."
            value={data.title || ''}
            onChangeText={(text) => setAnswerForQuestion('title', text)}
            style={tw`mb-4 p-3 border border-gray-300 rounded-lg`}
          />
          <TextInput
            placeholder="Describe in more detail..."
            value={data.description || ''}
            onChangeText={(text) => setAnswerForQuestion('description', text)}
            multiline
            numberOfLines={4}
            style={tw`p-3 border border-gray-300 rounded-lg`}
          />
          {!isCurrentPageValid() && (
            <Text style={tw`text-red-500 text-xs text-center mt-2`}>
              Please provide both a title (min 5 chars) and description (min 10 chars)
            </Text>
          )}
        </>
      );
    }

    return (
      <>
        {question.options?.map((option: string, idx: number) => (
          <TouchableOpacity
            key={idx}
            onPress={() => setAnswerForQuestion(question.name, option)}
            style={tw`flex-row gap-2 px-4 py-2.5 ${idx !== question.options.length - 1 ? 'border-b' : ''} border-white/80`}
          >
            <View
              style={tw`${data[question.name] === option ? `bg-primary-${theme}` : `bg-paragraph-${theme3} border border-primary-${theme}`} w-[18px] h-[18px] rounded-full`}
            />
            <Text style={tw`text-sm text-paragraph-${theme} font-medium`}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </>
    );
  };

  return (
    <>
      <AuthLayout>
        <View style={tw`absolute fixed bg-primary-${theme} flex-1 w-[1000%] h-[1000%] top-[-100%] left-[-100%]`} />
        <View style={tw`flex-1 centered`}>
          <Text style={tw`text-3xl font-bold-2 text-white text-center`}>
            Creating your Request
          </Text>
          <View>
          </View>
        </View>
      </AuthLayout>
      
    </>
  );
}
