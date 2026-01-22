import { Button } from "@/components";
import ImageUploadSheet from "@/components/image-upload-sheet";
import tw from "@/libs/twrnc";
import { useAllServiceTags } from "@/modules/profile/hooks/useServiceTags";
import { useThemeStrs } from "@/store/theme-store";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import { createShimmerPlaceHolder } from 'expo-shimmer-placeholder';
const ShimmerPlaceHolder = createShimmerPlaceHolder(LinearGradient)

import { optimizeImageUrl } from "@/utils";
import PagerView from "react-native-pager-view";
import Animated, { FadeIn, FadeOut, ZoomIn, ZoomInEasyDown } from "react-native-reanimated";
import { CREAETE_LEAD_QUESTIONS } from "../constants/questions";

// In-file components
interface DescriptionQuestionProps {
  data: NewLeadModalData;
  setAnswerForQuestion: (questionName: keyof NewLeadModalData, answer: any) => void;
  theme: string;
}

const DescriptionQuestion: React.FC<DescriptionQuestionProps> = ({
  data,
  setAnswerForQuestion,
  theme,
}) => {
  const [images, setImages] = useState<string[]>(data.images || []);
  const [addingImages, setAddingImages] = useState(false);

  // Sync images state to parent via setAnswerForQuestion
  useEffect(() => {
    setAnswerForQuestion("images", images);
    console.log(images)
  }, [images]);

  return (
    <>
      {/* <TextInput
        placeholder="Title for your request..."
        value={data?.title}
        numberOfLines={1}
        onChangeText={(text) => setAnswerForQuestion("title", text)}
        style={tw`mb-4 py-2 text-center mx-4 border-b-[0.5px] pt-6 text-sm text-paragraph-${theme} border-primary-${theme}/50`}
      /> */}
      <View style={tw`px-6  bg-white min-h-[180px] flex-col h-fill-content border-gray-300/20 rounded-lg m-4`} >
        <TextInput
          multiline
          value={data.description || ""}
          onChangeText={(text) => setAnswerForQuestion("description", text)}
          placeholder="Describe your request in detail..."
          numberOfLines={4}
          placeholderTextColor={tw.color(`paragraph-${theme}/50`)}
          style={tw`text-sm py-6 text-paragraph-${theme}`}
        />

        <ScrollView horizontal contentContainerStyle={tw`my-2 w-full centered container`}>
          {images?.map((url: string) => (
            <View key={url} style={tw`relative mr-2`}>
              <Animated.Image
                source={{ uri: optimizeImageUrl(url, 50) }}
                style={tw`w-20 h-20 rounded-lg bg-black/10`}
                resizeMode="cover"
              />
              <TouchableOpacity
                style={tw`absolute top-1 right-1 bg-error-dark/60 rounded-full p-0.5`}
                onPress={() => {
                  setImages(imgs => imgs.filter(curr => curr !== url))
                }}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="close" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}
          <TouchableOpacity
            style={tw`w-20 h-20 flex-row bg-card-light centered rounded-lg border-primary/50 absolte top-0 right-0`}
            onPress={() => setAddingImages(true)}
          >
            <MaterialCommunityIcons name="image-plus-outline" size={20} color={tw.color("primary")} />
          </TouchableOpacity>

        </ScrollView>

      </View>
      <ImageUploadSheet
        onClose={() => setAddingImages(false)}
        onUploaded={(result) => setImages(imgs => [...imgs, result.secure_url])}
        visible={addingImages}
      />
    </>
  );
};

type OptionType = string | { value: string, display: string }

interface NormalQuestionProps {
  question: string;
  name: string;
  value: NewLeadModalData;
  setAnswerForQuestion: (questionName: keyof NewLeadModalData, answer: string) => void;
  options?: OptionType[]
  theme: string;
  onOptionSelected?: () => void;
}

const NormalQuestion: React.FC<NormalQuestionProps> = ({
  question,
  options,
  name,
  value: currentValue,
  setAnswerForQuestion,
  theme,
  onOptionSelected,
}) => {
  options = options
  return (
    <>
      {options ? options.map((option: OptionType, idx: number) => {
        //@ts-ignore
        const display = option?.display || option
        //@ts-ignore
        const value = option?.value || option

        return (
          <TouchableOpacity
            key={value}
            //@ts-ignore
            onPress={() => {
              setAnswerForQuestion(name, value);
              onOptionSelected?.();
            }}
            style={tw`flex-row gap-2 px-4 py-2.5 ${idx !== options.length - 1 ? "border-b" : ""
              } border-white/80`}
          >
            <View
              style={tw`${currentValue === value
                ? `bg-primary-${theme}`
                : `bg-page-${theme} border border-primary-${theme}`
                } w-[18px] h-[18px] rounded-full`}
            />
            <Text style={tw`text-sm text-paragraph-${theme} font-medium`}>
              {display}
            </Text>
          </TouchableOpacity>
        )
      }) : (
        Array(3).fill(0).map((_, idx) => (
          <View
            style={tw`w-full px-2`}>
            <ShimmerPlaceHolder
              key={name + idx}
              style={tw`h-[20px] my-2 rounded-md opacity-50 w-full`}
            />
          </View>
        ))
      )}
    </>
  );
};

interface NewLeadModalProps {
  visible: boolean;
  onClose: () => void;
  handleSubmit: (data: NewLeadModalData) => void;
}

const bgStyle = "absolute flex-1 w-full h-full bg-lighter/50";
const navigationButtonStyle = "px-5 py-2 bg-card-light";

type NewLeadModalData = Partial<
  Record<
    "title" | "images" | (typeof CREAETE_LEAD_QUESTIONS)[number]["name"],
    any
  >
>;

export const NewLeadModal: React.FC<NewLeadModalProps> = ({
  visible,
  onClose,
  handleSubmit,
}) => {
  const questions = CREAETE_LEAD_QUESTIONS;

  // Remove images and addingImages state from here
  const { theme } = useThemeStrs();
  const [data, setData] = useState<NewLeadModalData>({});
  const [currentPage, setCurrentPage] = useState(0);
  const pagerRef = useRef<PagerView>(null);

  const {
    data: serviceTags,
    isLoading: isLoadingServiceTags,
    error: errorWithServiceTags,
  } = useAllServiceTags();

  const setAnswerForQuestion = (
    questionName: keyof NewLeadModalData,
    answer: string
  ) => {
    setData((prev) => ({
      ...prev,
      [questionName]: answer,
    }));
  };

  const [errMsg, setErrMsg] = useState<string>("");
  useEffect(() => {
    if (errMsg) {
      const timer = setTimeout(() => setErrMsg(""), 1000);
      return () => clearTimeout(timer);
    }
  }, [errMsg]);

  const isCurrentPageValid = (throws = false) => {
    const currentQuestion = questions[currentPage];
    let message = "";
    if (!currentQuestion) {
      message = "Invalid question.";
    } else {
      const currentValue = data[currentQuestion.name];
      if (currentQuestion.name === "description") {
        // if (!data.title || data.title.trim().length < 5) {
        // message = "Title must be at least 5 characters.";
        if (!currentValue || currentValue.trim().length < 10) {
          message = "Description must be at least 10 characters.";
        }
      } else if (!currentValue || currentValue.trim().length === 0) {
        message = `${currentQuestion.question} is required.`;
      }
    }

    if (message) {
      if (throws)
        setErrMsg(message)
      return false;
    } else {
      if (errMsg)
        setErrMsg("");
      return true;
    }
  };

  const isAllPagesValid = () => {
    return questions.every((question) => {
      const value = data[question.name];
      if (question.name === "description") {
        return (
          //data.title &&
          //data.title.trim().length >= 5 &&
          value &&
          value.trim().length >= 10
        );
      }
      return value && value.trim().length > 0;
    });
  };

  const handleNextPressed = () => {
    if (currentPage === questions.length - 1) {
      if (isCurrentPageValid(true))
        if (isAllPagesValid()) {
          handleSubmit({ ...data });
          onClose();
        } else {
          setErrMsg("Please fill all fields correctly before submitting.");
        }
      return;
    }
    if (isCurrentPageValid(true) && currentPage < questions.length - 1) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      pagerRef.current?.setPage(nextPage);
    }
  };

  const handleBackPressed = () => {
    if (currentPage > 0) {
      const prevPage = currentPage - 1;
      setCurrentPage(prevPage);
      pagerRef.current?.setPage(prevPage);
    } else {
      onClose();
    }
  };

  const handlePageSelected = (event: any) => {
    const newPage = event.nativeEvent.position;
    setCurrentPage(newPage);
  };

  const serviceTagsOptions = serviceTags?.map(sTag => ({ value: sTag.id, display: String(sTag.name) || "EMPTY TAG" } as OptionType))

  return (
    visible && <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={tw`absolute z-50 w-full h-full left-0 top-0`}>
      <Pressable onPress={onClose} style={tw.style(bgStyle, 'bg-black/50')}>
        <BlurView
          intensity={20}
          experimentalBlurMethod="dimezisBlurView"
          tint="dark"
          style={tw`flex-1 h-full w-full`}
        //style={tw.style(bgStyle)}
        />
      </Pressable>

      <View style={tw`flex-1 centered container`}>
        <Animated.View
          entering={ZoomInEasyDown.springify(200)}
          exiting={FadeOut}
          style={tw` shadow-xl w-full bg-page-${theme} py-6 rounded-3xl`}
        >
          <View>
            {/* Progress Indicator */}
            <View style={tw`flex-row justify-center items-center mb-4`}>
              {questions.map((_, index) => (
                <Animated.View
                  entering={ZoomIn.springify(100).delay(50 * index)}
                  key={index}
                  style={tw`w-2 h-2 rounded-full mx-1 ${index === currentPage
                    ? `bg-white border-2 scale-150 border-primary`
                    : currentPage >= index
                      ? `bg-primary`
                      : `bg-paragraph-${theme}/40`
                    }`}
                />
              ))}
            </View>

            <PagerView
              ref={pagerRef}
              style={tw`w-full flex-grow h-[300px]`}
              initialPage={0}
              onPageSelected={handlePageSelected}
              scrollEnabled={isAllPagesValid()}
            >
              {questions.map((question, index) => (
                <View key={question.name} style={tw`px-9`}>
                  <Text
                    style={[
                      tw`te. t-lg font-semibold text-center mx-auto text-primary-${theme}`,
                      { lineHeight: 24 },
                    ]}
                  >
                    {question.question}
                  </Text>
                  <View
                    style={tw`bg-primary/50 h-px w-[60%] mx-auto mt-1.5 mb-6`}
                  />

                  <View style={tw`flex-1 items-top `}>
                    <View style={[tw`max-h-full overflow-hidden rounded-xl`]}>
                      <ScrollView
                        nestedScrollEnabled
                        style={tw`bg-card-${theme}/1 overflow-hidden rounded-xl border-[0.4px] border-primary-${theme} flex-shrink`}
                        contentContainerStyle={tw`pb `}
                      >
                        {
                          (question.name === "description") ?
                            (
                              <DescriptionQuestion
                                data={data}
                                setAnswerForQuestion={setAnswerForQuestion}
                                theme={theme}
                              />
                            ) : (
                              <NormalQuestion
                                question={question.question}
                                name={question.name}
                                value={data[question.name]}
                                //@ts-ignore
                                options={question.name === 'serviceType' ? serviceTagsOptions : question.options}
                                setAnswerForQuestion={setAnswerForQuestion}
                                theme={theme}
                                onOptionSelected={handleNextPressed}
                              />
                            )
                        }
                      </ScrollView>
                      <LinearGradient
                        colors={[
                          tw.color("light")!,
                          tw.color(`bg-page-${theme}`) + "00"!,
                        ]}
                        style={tw`opacity-30 absolute -z-10 top-0 w-[120%] h-[100px]`}
                      />
                    </View>
                    <Text
                      style={tw`text-red-500 text-xs text-center mt-2 min-h-[20px]`}
                    >
                      {errMsg || " "}
                    </Text>
                  </View>
                </View>
              ))}
            </PagerView>
            <View style={tw`flex-row justify-between px-9 pt-4`}>
              <Button
                text={currentPage > 0 ? "back" : "Cancel"}
                pill
                onPress={handleBackPressed}
                type={"ghost"}
                textStyle={tw`text-sm+ font-medium`}
                style={tw`${navigationButtonStyle}`}
              />
              <Button
                pill
                textStyle={tw.style(
                  `text-sm+ font-medium text-primary font-bold`,
                  !isCurrentPageValid() && "opacity-50"
                )}
                text={
                  currentPage === questions.length - 1 ? "Submit" : "Next"
                }
                onPress={handleNextPressed}
                style={tw`${navigationButtonStyle}`}
              />
            </View>
          </View>
        </Animated.View>
      </View>
    </Animated.View>
  );
};

export default NewLeadModal;
