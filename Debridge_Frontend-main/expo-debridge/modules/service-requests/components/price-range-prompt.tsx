import { useFormSubmit, useDynamcicColors } from "@/shared/hooks";
import tw from "@/libs/twrnc";
import React from "react";
import { KeyboardAvoidingView, Platform, Text, TouchableOpacity, View } from "react-native";
import { z } from "zod";
import TextInputField from "@/components/input";

const priceRangeSchema = z.object({
	lowest_price: z.string()
		.min(1, 'Enter your lowest price for the job')
		.regex(/^\d+$/, 'Please enter a number')
		.transform(Number)
		.refine(val => val > 0, 'Lowest price must be greater than 0'),

	highest_price: z.string()
		.min(1, 'Enter your highest price for the job')
		.regex(/^\d+$/, 'Please enter a number')
		.transform(Number)
		.refine(val => val > 0, 'Highest price must be greater than 0'),
}).refine(
	(data) => data.highest_price >= data.lowest_price,
	{ message: 'Highest price must be greater than or equal to lowest price' }
);

export interface PriceRangePromptProps {
	onSubmit: (data: { lowest_price: number; highest_price: number }) => void;
	onClose?: () => void;
}

export default function PriceRangePrompt({ onSubmit, onClose }: PriceRangePromptProps) {
	const { primary } = useDynamcicColors();
	const { control, onSubmit: submitFn, formState: { isLoading } } = useFormSubmit<{
		lowest_price: number;
		highest_price: number;
	}>({
		schema: priceRangeSchema,
		defaultValues: {
			lowest_price: 0,
			highest_price: 0,
		},
		onValid: onSubmit,
		defaultErrMsg: 'Please enter valid price range.',
	});

	return (
		<KeyboardAvoidingView behavior={'padding'} keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 20} style={tw`flex`}>
			<View style={tw`gap-4 p-4`}>
				<Text style={tw`text-base font-medium text-center text-paragraph-light ${primary}`}>
					What is your price for this job?
				</Text>
				<Text style={tw`text-xs text-center text-sub-paragraph-light`}>
					Enter your lowest and highest price range
				</Text>

				<TextInputField
					name="lowest_price"
					control={control}
					label="Lowest price"
					placeholder="e.g. 5000"
					keyboardType="numeric"
					numberOfLines={1}
				/>

				<TextInputField
					name="highest_price"
					control={control}
					label="Highest price"
					placeholder="e.g. 15000"
					keyboardType="numeric"
					numberOfLines={1}
				/>

				<TouchableOpacity
					style={tw`bg-${primary} rounded-full py-3 px-6 mt-4`}
					onPress={submitFn}
					disabled={isLoading}
				>
					<View style={tw`items-center`}>
						<Text style={tw`text-white font-semibold`}>
							{isLoading ? 'Submitting...' : 'Submit Price Range'}
						</Text>
					</View>
				</TouchableOpacity>
			</View>
		</KeyboardAvoidingView>
	);
}
