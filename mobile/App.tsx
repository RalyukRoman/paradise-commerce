import { PersistQueryClientProvider }      from '@tanstack/react-query-persist-client';
import { StatusBar }                     from 'expo-status-bar';
import { useEffect, useState }           from 'react';
import { StyleSheet, Text, View }        from 'react-native';
import {
  hydrateAuthToken,
  QUERY_CACHE_MAX_AGE,
  queryClient,
  queryPersister,
} from './src/shared/api';

export default function App() {
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    hydrateAuthToken().finally(() => {
      setIsAuthReady(true);
    });
  }, []);

  if (!isAuthReady) {
    return null;
  }

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: queryPersister,
        maxAge: QUERY_CACHE_MAX_AGE,
      }}
    >
      <View style={styles.container}>
        <Text>Open up App.tsx to start working on your app!</Text>
        <StatusBar style="auto" />
      </View>
    </PersistQueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
