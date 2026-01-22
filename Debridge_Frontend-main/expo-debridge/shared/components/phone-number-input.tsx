import { useInputErrorAnimation } from '@/hooks/useInputErrorAnimation';
import tw from '@/libs/twrnc';
import { usePromptOverlayStore } from '@/store';
import { useThemeStrs } from '@/store/theme-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import React, { useEffect, useState } from 'react';
import { Control, useController } from 'react-hook-form';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import CountryFlag from "react-native-country-flag";
import Animated from 'react-native-reanimated';
import CustomBottomSheetModal from './custom-bottom-sheet-modal';
import InputErrorText from './input-error-text';
import { Label } from './label';

//const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)
const supported = ['+234']
const country_codes = [
	{ code: '+234', name: 'ng', country: 'Nigeria' },
	{ code: '+233', name: 'gh', country: 'Ghana' },
	{ code: '+44', name: 'gb', country: 'United Kingdom' },
	{ code: '+1', name: 'us', country: 'United States' },
	{ code: '+91', name: 'in', country: 'India' },
	{ code: '+27', name: 'za', country: 'South Africa' },
	{ code: '+61', name: 'au', country: 'Australia' },
	{ code: '+81', name: 'jp', country: 'Japan' },
	{ code: '+49', name: 'de', country: 'Germany' },
	{ code: '+33', name: 'fr', country: 'France' },
	{ code: '+39', name: 'it', country: 'Italy' },
	{ code: '+34', name: 'es', country: 'Spain' },
	{ code: '+55', name: 'br', country: 'Brazil' },
	{ code: '+7', name: 'ru', country: 'Russia' },
	{ code: '+86', name: 'cn', country: 'China' },
	{ code: '+82', name: 'kr', country: 'South Korea' },
	{ code: '+351', name: 'pt', country: 'Portugal' },
	{ code: '+90', name: 'tr', country: 'Turkey' },
	{ code: '+62', name: 'id', country: 'Indonesia' },
];

function splitPhoneNumber(input: string) {
	const phoneNumber = parsePhoneNumberFromString(input);
	if (phoneNumber && phoneNumber.isValid()) {
		return {
			code: '+' + phoneNumber.countryCallingCode,
			phone: phoneNumber.nationalNumber,
		};
	}
	const match = input.match(/^\+(\d{1,4})?(.*)/);
	return {
		code: match?.[1] ? '+' + match[1] : '',
		phone: match?.[2] || '',
	};
}

export default function PhoneNumberInputField({
	label,
	name,
	control,
	placeholder = 'enter phone number',
	light = true,
}: {
	label: string;
	name: string;
	control: Control<any>;
	placeholder?: string;
	light?: boolean;
}) {

	const [focused, setFocused] = useState(false);
	const [sheetVisible, setSheetVisible] = useState(false);
	const alert = usePromptOverlayStore(s => s.show)
	const {
		field: { onChange, value },
		fieldState: { error: fieldError },
	} = useController({
		name,
		control,
		defaultValue: '',
	});

	// --- LOGIC REFACTOR ---
	const [selectedCode, setSelectedCode] = useState(country_codes[0].code);
	const [localPhone, setLocalPhone] = useState('');

	// On mount, parse value and set selectedCode/localPhone
	useEffect(() => {
		const parsed = splitPhoneNumber(value || '');
		if (parsed.code) {
			setSelectedCode(parsed.code);
		}
		setLocalPhone(parsed.phone || '');
	}, []); // only on mount

	// Sync local state to RHF value
	useEffect(() => {
		if (selectedCode || localPhone) {
			onChange(selectedCode + localPhone);
		} else {
			onChange('');
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedCode, localPhone]);

	const selectedCountry = country_codes.find(c => c.code === selectedCode) || country_codes[0];

	const openSheet = () => setSheetVisible(true);
	const closeSheet = () => setSheetVisible(false);

	const promptUnsupportedCountry = () => {
		closeSheet();
		alert('Sorry', 'We do not support your country yet. Please contact support for assistance.',);
	};

	const handleCodeSelect = (item: { code: string; name: string }) => {
		if (!supported.includes(item.code))
			return promptUnsupportedCountry()
		setSelectedCode(item.code);
		closeSheet();
	};
	const { translateStyles, localError, animatedBorderStyle } = useInputErrorAnimation({
		error: fieldError?.message,
		value: localPhone,
		focused,
	});

	const { theme, theme2 } = useThemeStrs()
	const textColor = (focused || localPhone) ? `paragraph-${theme}` : `paragraph-${theme}/60`

	return (
		<View style={tw``}>
			<Label text={label} light={light} />
			<Animated.View style={[tw`relative justify-between`, translateStyles]}>
				<Animated.View
					style={[
						tw.style(
							'flex-row items-center gap-1 border border-white rounded-xl',
						),
						animatedBorderStyle
					]}
				>
					<TouchableOpacity
						onPress={openSheet}
						style={tw`px-3 py-[18px] flex-row items-center gap-1`}
					>
						<CountryFlag isoCode={selectedCountry.name} size={20} style={tw`rounded`} />
						<Text style={tw.style(
							`text-base font-medium text-${textColor}`
						)}>
							{selectedCountry.code}
						</Text>
					</TouchableOpacity>

					<View style={tw.style(
						`w-[1px] rounded-full h-[80%] my-auto bg-${textColor}`,
					)} />

					<TextInput
						style={tw.style(
							`flex-1 px-4 py-[18px] text-base text-${textColor}`,
						)}
						value={localPhone}
						onFocus={() => setFocused(true)}
						onBlur={() => setFocused(false)}
						onChangeText={text => setLocalPhone(text.trim())}
						placeholder={placeholder}
						keyboardType="phone-pad"
					//placeholderTextColor={tw.color('primary/50')}
					/>
				</Animated.View>
			</Animated.View>

			<InputErrorText children={localError} />

			<CustomBottomSheetModal
				visible={sheetVisible}
				onClose={closeSheet}
				heading="Select country"
				snapPoints={["50%", "100%"]}
				style={tw`container`}
				containerStyle={tw``}
			>
				<BottomSheetFlatList
					data={country_codes}
					keyExtractor={(item) => item.code}
					renderItem={({ item }) => (
						<TouchableOpacity
							onPress={() => handleCodeSelect(item)}
							style={tw`py-4 border-b border-soft-${theme}/20 flex-row items-center gap-3`}
						>
							<CountryFlag isoCode={item.name} size={24} style={tw`rounded`} />
							<View style={tw``}>
								<Text style={tw`text-base font-medium text-paragraph-${theme2}`}>{item.country}</Text>
								<Text style={tw`text-xs font-medium text-sub-paragraph-${theme2}`}>({item.code})</Text>
							</View>
						</TouchableOpacity>
					)}
					ListFooterComponent={
						<TouchableOpacity
							onPress={promptUnsupportedCountry}
							style={tw`py-3 pt-5`}
						>
							<Text style={tw`text-center text-sub-paragraph-${theme}/50 font-medium text-sm+`}>i don't see my country</Text>
						</TouchableOpacity>
					}
				/>
			</CustomBottomSheetModal>
		</View>
	);
}
