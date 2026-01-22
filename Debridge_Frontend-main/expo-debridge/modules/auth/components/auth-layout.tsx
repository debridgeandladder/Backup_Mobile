import tw from '@/libs/twrnc';
import React from 'react';
import { ScrollView } from 'react-native-gesture-handler';

interface AuthLayoutProps {
  children: React.ReactNode;
  centered?: boolean;
}


export const AuthLayout = ({ children, }: AuthLayoutProps) => {

  //const scrollHandler = usePageScrollHandler();

  return (
    <ScrollView
      //onScroll={scrollHandler}
      contentContainerStyle={tw`flex-grow py-[5%]`}
      style={tw`flex-grow container `}>
      {children}
    </ScrollView>
  );
}; 
