import { EnclosedLayout } from "@/components/enclosed-layout";
import TextInputField from "@/components/input";
import ImageUploadSheet from "@/components/image-upload-sheet";
import tw from "@/libs/twrnc";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { usePromptOverlayStore } from "@/store";
import { useThemeStrs } from "@/store/theme-store";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { z } from "zod";
import { AuthHeader } from "@/modules/auth/components";
import { usePrimaryColor } from "@/hooks/useThemeStyles";

const supportSchema = z.object({
  complaint: z.string().min(10, 'Complaint must be at least 10 characters'),
  images: z.array(z.string()).optional(),
});

interface SupportForm {
  complaint: string;
  images?: string[];
}

const Support = () => {
  const { theme } = useThemeStrs();
  const [images, setImages] = useState<string[]>([]);
  const [addingImages, setAddingImages] = useState(false);
  const Alert = usePromptOverlayStore();

  const { control, onSubmit, formState: { isLoading } } = useFormSubmit<SupportForm>({
    schema: supportSchema,
    defaultValues: {
      complaint: '',
      images: [],
    },
    onValid: async (data) => {
      try {
        // TODO: Implement API call to submit support request
        console.log('Support request:', { ...data, images });

        Alert.show(
          'Support Request Submitted',
          'Thank you for contacting us. We will get back to you soon.',
          [{ text: 'OK' }],
          'success'
        );
      } catch (error) {
        Alert.show(
          'Error',
          'Failed to submit support request. Please try again.',
          [{ text: 'OK' }],
          'error'
        );
      }
    },
    defaultErrMsg: 'Please fill in all required fields.',
  });

  const primary = usePrimaryColor();
  return (
    <EnclosedLayout heading="Support">
      <ScrollView style={tw`flex-1 bg-page-light`} contentContainerStyle={tw`flex-grow gap-4 py-6 p4`}>
        <View style={tw`gap-4`}>
          <AuthHeader
            title="Need Help?"
            subtitle="Tell us your complaint and we'll get back to you soon."
          />
          <TextInputField
            name="complaint"
            control={control}
            label="Tell us your complaint"
            placeholder="Describe your issue in detail..."
            numberOfLines={6}
            style={tw`h-32`}
            multiline
          />

          <View style={tw`gap-2`}>
            <Text style={tw`text-sm font-medium text-${primary}-${theme}`}>
              Attach a file? (optional)
            </Text>
            <View style={tw`gap-2 flex-wrap centered flex-row`}>
              {images.map((url: string) => (
                <View key={url} style={tw`relative`}>
                  <TouchableOpacity
                    style={tw`w-40 h-40 rounded-lg bg-black/10`}
                    onPress={() => setImages(imgs => imgs.filter(curr => curr !== url))}
                  >
                    <Ionicons name="close" size={16} color="#f00" style={tw`absolute top-1 right-1`} />
                  </TouchableOpacity>
                </View>
              ))}
              <TouchableOpacity
                style={tw`w-40 h-40 flex-1 flex-row bg-card-light centered rounded-lg border-${primary}/50`}
                onPress={() => setAddingImages(true)}
              >
                <MaterialCommunityIcons name="image-plus-outline" size={20} color={tw.color(primary)} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Submit Button */}
      <Animated.View
        entering={FadeInDown.duration(800)}
        style={tw`absolute bottom-12 left-0 right-0 items-center`}
      >
        <TouchableOpacity
          style={tw`bg-${primary} rounded-full py-4 w-4/5`}
          onPress={onSubmit}
          disabled={isLoading}
        >
          <View style={tw`gap-4 items-center flex-row centered`}>
            <Text style={tw`text-white font-semibold text-lg`}>
              Submit Support Request
            </Text>
            {isLoading && <Ionicons name="refresh" size={20} color="white" />}
          </View>
        </TouchableOpacity>
      </Animated.View>

      <ImageUploadSheet
        visible={addingImages}
        onClose={() => setAddingImages(false)}
        onUploaded={(result) => setImages(imgs => [...imgs, result.secure_url])}
      />
    </EnclosedLayout>
  );
};

export default Support;
