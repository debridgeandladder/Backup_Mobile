import { useThemeStr } from '@/store/theme-store';
import { extractZodError } from '@/utils/extractZodError';
import React from 'react';
import Toast, { BaseToast, ErrorToast, ToastConfig, ToastShowParams } from 'react-native-toast-message';
import tw from './twrnc';

// Custom Toast config matching project styles
export const toastConfig:ToastConfig = {
  success: (props) => {
    const theme = useThemeStr();
    return (
    <BaseToast
      {...props}
        style={tw.style(
          'border-l-4 rounded-2xl min-h-[60px] py-2 px-3',
          `bg-dark-${theme}`,
          `border-success-${theme}`,
        )}
      contentContainerStyle={tw`px-0`}
        text1Style={tw`text-heading-${theme} font-bold text-base`}
        text2Style={tw`text-paragraph-${theme} text-sm`}
    />
    );
  },
  error: (props) => {
    const theme = useThemeStr();
    return (
    <ErrorToast
      {...props}
        style={tw.style(
          'border-l-4 rounded-2xl min-h-[60px] py-2 px-3',
          `bg-dark-${theme}`,
          `border-error-${theme}`,
        )}
        text1Style={tw`text-heading-${theme} font-bold text-base`}
      text2NumberOfLines={2}
        text2Style={tw`text-paragraph-${theme} text-xs`}
    />
    );
  },
  info: (props) => {
    const theme = useThemeStr();
    return (
    <BaseToast
      {...props}
        style={tw.style(
          'border-l-4 rounded-2xl min-h-[60px] py-2 px-3',
          `bg-dark-${theme}`,
          `border-soft-${theme}`,
        )}
        text1Style={tw`text-heading-${theme} font-bold text-base`}
        text2Style={tw`text-paragraph-${theme} text-sm`}
    />
    );
  },
}

export function showToast({ type = 'success', text1, text2, ...rest }: ToastShowParams) {
  Toast.show({
    type,
    text1,
    text2,
    ...rest,
  });
}


export  const ConfiguredToast=()=> <Toast config={toastConfig} />


export const FormErrorToast=(heading='Error',defaultMsg='Error validating inputs')=>(e: unknown)=>{
    console.log(e)
    showToast({
      type:'error',
      text1:heading,
      text2:extractZodError(e,defaultMsg)
  })
};