import tw from "@/libs/twrnc";
import { ColorValue } from "react-native";

export const GRADIENT_COLORS:Record<string,[ColorValue,ColorValue,...ColorValue[]]> = {
  light:[ 
     tw.color('light')!,
     tw.color('page-light')! 
   ],
  dark:[
    tw.color('primary-dark')!,
   tw.color('primary')!,
  ],
}