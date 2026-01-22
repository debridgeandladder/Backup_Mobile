import tw from "@/libs/twrnc";
import { View , ViewStyle } from "react-native";


export const Hr = ({ style }: { style?: ViewStyle }) => (
        <View style={tw.style( `h-px flex-1 bg-white/80`, style)}/>
)