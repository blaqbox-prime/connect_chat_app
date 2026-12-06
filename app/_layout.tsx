import { SplashScreen, Stack } from 'expo-router';

import { SessionProvider, useSession } from '../lib/auth-context';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { env } from '@/lib/env';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  
  console.log('Supabase URL:', env.supabaseUrl);

  return (
    
    <GluestackUIProvider mode="dark">
      <SessionProvider>
      <SplashScreenController />
      <RootNavigator />
    </SessionProvider>
    </GluestackUIProvider>
  
  );
}

function SplashScreenController() {
  const { isLoading } = useSession();

  if (!isLoading) {
    SplashScreen.hide();
  }

  return null;
}

function RootNavigator() {
  const { session } = useSession();

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#10141a' } }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}