import tw from "@/libs/twrnc";
import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BgGradient from "@/components/bg-gradient";
import { usePrimaryColor } from "@/hooks/useThemeStyles";
import CustomTabBar from "./custom-tab-bar";
import { useSidebarStore } from "@/store/sidebar-store";
import { SimpleHeader } from "./simple-header";

interface EnclosedLayoutProps {
  children: React.ReactNode;
  heading?: string;
}

export const EnclosedLayout: React.FC<EnclosedLayoutProps> = ({ children, heading = '' }) => {
  const primary = usePrimaryColor();

  //const toggleSidebar = useSidebarStore((s) => s.toggleSidebar);
  return (
    <View style={tw`flex-1 p-2 pb-0 `}>
      <BgGradient
        from={tw.color(`${primary}`)}
        to={tw.color('light')}
      />
      <SafeAreaView
        edges={{ top: 'maximum', bottom: 'off' }}
        style={tw`flex-1 `}
      >
        <SimpleHeader heading={heading} />

        <View style={tw`shadow-xl  bg-page-light container pb-0 rounded-3xl pt-2 rounded-tr-2 flex-1`}>

          <SafeAreaView
            edges={{ top: 'off', bottom: 'maximum' }}
            style={tw` flex-1 py-2 `}
          >
            {children}
          </SafeAreaView>
        </View>
      </SafeAreaView>
    </View>
  );
};
