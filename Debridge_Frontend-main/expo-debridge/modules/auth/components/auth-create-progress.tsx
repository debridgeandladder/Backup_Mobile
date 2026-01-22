import tw from "@/libs/twrnc"
import { useThemeStrs } from "@/store/theme-store"
import React from "react"
import { Text, View } from "react-native"
import { useAuthStore } from "../store/auth-store"
import { UserRole } from "../types"
import { usePrimaryColor } from "@/hooks/useThemeStyles"
import { useLocalSearchParams } from 'expo-router'

export const AuthStepsProgress = () => {
  const { theme, theme3 } = useThemeStrs()
  const role = useAuthStore(s => s.newUserInfo?.role) || useLocalSearchParams().role as UserRole || UserRole.SERVICE_USER;
  const primary = usePrimaryColor()

  const userInfo = useAuthStore(s => s.newUserInfo);
  const providerInfo = useAuthStore(s => s.serviceProviderInfo);

  const stepCount = userInfo.role === UserRole.SERVICE_USER ? 3 : 4
  let currentStep = 0
  if (userInfo?.role) currentStep = 1
  if (userInfo?.password) currentStep = 2
  if (userInfo?.full_name) currentStep = 3
  if (providerInfo?.bio) currentStep = 4

  console.log("CSTEP", currentStep);

  return (
    <View style={tw`centered flex-row px-8 pb-2`}>
      {Array(stepCount).fill(0).map((_, idx) => {
        const stepNo = idx + 1;
        const completed = currentStep >= stepNo;
        const current = (currentStep + 1) === stepNo
        return (
          <React.Fragment key={idx}>
            <View
              style={tw.style(
                `rounded-full centered w-[42px] h-42px`,
                completed ? `bg-${primary}-${theme}` : `${current ? 'border-4' : 'border'} border-${primary}-${theme}`
              )}
            >
              <Text style={tw.style(
                `text-xl`,
                completed ? `text-page-${theme}` : `text-sub-paragraph-${theme}/50`
              )}>{stepNo}</Text>
            </View >
            {/*LINE*/}
            {
              (idx !== stepCount - 1) && <View
                style={tw.style(
                  completed ? ` h-[4px]` : `bg-soft-${theme} h-px`,
                  ` flex-1 bg-${primary}-${theme} `
                )}
              />
            }
          </React.Fragment>
        )
      })}
    </View >
  )
}
