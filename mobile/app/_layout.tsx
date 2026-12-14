import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { Stack }                      from 'expo-router';
import { StatusBar }                  from 'expo-status-bar';
import { useEffect, useState }        from 'react';
import { SafeAreaProvider }           from 'react-native-safe-area-context';

import {
  hydrateAuthToken,
  QUERY_CACHE_MAX_AGE,
  queryClient,
  queryPersister,
  subscribeFocusManager,
} from '../src/shared/api';

export default function RootLayout() {
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    hydrateAuthToken().finally(() => {
      setIsAuthReady(true);
    });
  }, []);

  useEffect(() => {
    return subscribeFocusManager();
  }, []);

  if (!isAuthReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{
          persister: queryPersister,
          maxAge: QUERY_CACHE_MAX_AGE,
          buster: '1.0.0',
        }}
      >
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </PersistQueryClientProvider>
    </SafeAreaProvider>
  );
}
