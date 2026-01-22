import { createQuitAppWithPrompt, useUpdateLocation } from "@/libs";
import tw from "@/libs/twrnc";
import { useUserRole } from "@/modules/auth/hooks";
import { usePromptOverlayStore } from "@/store";
import { useThemeStore, useThemeStrs } from "@/store/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ReactNode, useMemo } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

type Action = {
  name: string;
  icon: string | ReactNode | ((color: string, size?: number,) => ReactNode);
  desc?: string;
  fn: () => void;
  IconType?: any//FC<{ size: number, name: string, color: string }>
}

export default function AllActions() {
  const { theme, theme2 } = useThemeStrs()

  const role = useUserRole()
  const toggleTheme = useThemeStore(s => s.toggleTheme)
  const { checkPermissions } = useUpdateLocation()
  const showPrompt = usePromptOverlayStore(s => s.show)

  const router = useRouter()
  const navigateFn = (path: string) => () => router.push(path as any)

  // Create quit app functions with prompt overlay
  const quitApp = createQuitAppWithPrompt(showPrompt)

  const handleLocationSettings = () => {
    checkPermissions()
  }

  const handleQuitApp = () => {
    quitApp.confirmAndQuit('Are you sure you want to exit the app?')
  }

  const actions = useMemo(() => [
    // {
    //   name: 'Toggle Theme',
    //   icon: theme !== 'dark' ? "sunny" : "moon",
    //   fn: toggleTheme
    // },
    {
      name: 'Manage Location',
      icon: 'location',
      fn: handleLocationSettings
    },
    {
      name: 'Manage Profile',
      icon: 'person',
      fn: navigateFn('profile')
    },
    {
      name: 'Leads Activity',
      icon: 'list',
      fn: navigateFn('activity')
    },
    {
      name: 'Exit App',
      icon: 'exit-outline',
      fn: handleQuitApp
    },

  ] as Action[], [theme, navigateFn])

  return (
    <ScrollView style={tw`container flex-1 py-10`}>
      <View style={[tw`flex-row flex-wrap justify-between gap-4 w-full `,]}>
        {actions.map(item => {
          const iconProps = {
            name: item.icon as any,
            color: tw.color(`primary-${theme}`)!,
            size: 28
          }
          const renderItemIcon = () => {
            if (item.IconType) return (<item.IconType {...iconProps} />)
            else if (typeof item.icon === 'string') return (<Ionicons {...iconProps} />)
            else if (typeof item.icon === 'function') return item.icon(iconProps.color, iconProps.size)
            else item.icon
          }

          return (
            <TouchableOpacity
              style={tw`items-center w-[20%]`}
              onPress={item.fn}
              key={item.name}
            >
              <View style={tw`w-12 h-12 border-r border-b border-r-primary-${theme}/50 border-primary-${theme} bg-primary/10 rounded-full items-center justify-center mb-2`}>
                {renderItemIcon()}
              </View>
              <Text style={tw`text-sm font-medium text-paragraph-${theme2}  text-center`}>{item.name}</Text>
            </TouchableOpacity>
          )
        }
        )}
      </View>
    </ScrollView>
  )
}
