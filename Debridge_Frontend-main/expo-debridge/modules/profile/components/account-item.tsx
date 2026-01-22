 import tw from "@/libs/twrnc"; import React from "react";
 import { Text, TouchableOpacity, View } from "react-native";
 import { Ionicons } from "@expo/vector-icons";
import { SectionDataItem } from "../types";
import { useDynamcicColors } from "@/hooks/useThemeStyles";

const AccountItem = ({ item, index, section }: { item: SectionDataItem; index: number; section: { title: string; data: SectionDataItem[] } }) => {
  const { primary, heading } = useDynamcicColors()
  const primaryColor = tw.color(primary)!
  return (
    <TouchableOpacity
      onPress={item.onPress}
      style={tw.style(
        "px-4 bg-card-light/4 gap-5 py-3 flex-row justify-between items-center ",
        index === 0 && "rounded-t-2xl",
        index === (section.data.length - 1) && "rounded-b-2xl"
      )}
    >
      <Text
        style={tw.style(
          `text-[15px] text-paragraph-light ${item.type === "danger" ? "text-red-600 font-semibold" : ""}`,
          item.label === "Edit Details" && "text-primary"
        )}
      >
        {item.label}
      </Text>

       {item.value && (
         <Text
           style={tw.style(
             `text-[15px] flex-1 overflow-x-scroll text-right font-semibold`,
             item.color === "green"
               ? primaryColor
               : item.color === "red"
                 ? "text-red-600"
                 : item.color === "orange"
                   ? "text-amber-500"
                   : primaryColor
           )}
         >
           {item.value}
         </Text>
       )}

        {item.icon && section.title !== "Verification Status" && (
          <Ionicons
            name="chevron-forward"
            size={20}
            color={item.label === "Edit Details" ? tw.color('primary') : tw.color('paragraph-light')}
          />
        )}
     </TouchableOpacity>
  );
}

export default AccountItem;
