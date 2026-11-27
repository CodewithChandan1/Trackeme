import { Redirect } from 'expo-router';

export default function Index() {
  // Check if user is authenticated
  // For now, always redirect to onboarding
  const isAuthenticated = false;

  if (isAuthenticated) {
    return <Redirect href="/(tabs)/home" />;
  }

  return <Redirect href="/(auth)/onboarding" />;
}
