import { Redirect, useLocalSearchParams } from 'expo-router';

export default function SignUpPager() {
  const params = useLocalSearchParams();
  
  // Create new params with mode=signup and preserve existing params
  const queryParams = new URLSearchParams();
  queryParams.set('mode', 'signup');
  
  // Forward any existing query params
  Object.entries(params).forEach(([key, value]) => {
    if (key !== 'mode' && value) {
      queryParams.set(key, String(value));
    }
  });
  
  const redirectUrl = `/auth/auth?${queryParams.toString()}`;
  
  return <Redirect href={redirectUrl as any} />;
}
