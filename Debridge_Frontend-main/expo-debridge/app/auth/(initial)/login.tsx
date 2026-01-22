import { Redirect, useLocalSearchParams } from 'expo-router';

export default function LoginPager() {
  const params = useLocalSearchParams();

  // Create new params with mode=login and preserve existing params
  const queryParams = new URLSearchParams();
  queryParams.set('mode', 'login');

  // Forward any existing query params
  Object.entries(params).forEach(([key, value]) => {
    if (key !== 'mode' && value) {
      queryParams.set(key, String(value));
    }
  });

  const redirectUrl = `/auth/auth?${queryParams.toString()}`;

  return <Redirect href={redirectUrl as any} />;
}

