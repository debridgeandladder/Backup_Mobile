import { createContext, ReactNode, useContext, useState } from 'react';
import { NewUserInfo, ServiceProviderInfo, SignupContextType, } from '../types/';

const SignupContext = createContext<SignupContextType | undefined>(undefined);

export function SignupProvider({ children }: { children: ReactNode }) {
  const [newUserInfo, setNewUserInfo] = useState<NewUserInfo>({});
  const [serviceProviderInfo, setServiceProviderInfoState] = useState<ServiceProviderInfo>({});

  const pariallySetNewUserInfo = (info: Partial<NewUserInfo>) => {
    setNewUserInfo(prev => ({
      ...prev,
      ...info,
    }));
  };

  const pariallySetServiceProviderInfo = (info: Partial<ServiceProviderInfo>) => {
    setServiceProviderInfoState(prev => ({
      ...prev,
      ...info,
    }));
  };

  return (
    <SignupContext.Provider
      value={{
        newUserInfo,
        setNewUserInfo: pariallySetNewUserInfo,
        serviceProviderInfo,
        setServiceProviderInfo: pariallySetServiceProviderInfo,
      }}
    >
      {children}
    </SignupContext.Provider>
  );
}

export function useSignup() {
  const context = useContext(SignupContext);
  if (context === undefined) {
    throw new Error('useSignup must be used within a SignupProvider');
  }
  return context;
}
