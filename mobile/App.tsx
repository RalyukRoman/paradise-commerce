import { QueryClientProvider }           from '@tanstack/react-query';
import { StatusBar }                     from 'expo-status-bar';
import { useEffect, useState }           from 'react';
import { StyleSheet, Text, View }        from 'react-native';
import { hydrateAuthToken, queryClient } from './src/shared/api';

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
    <QueryClientProvider client={queryClient}>
      <View style={styles.container}>
        <Text>Open up App.tsx to start working on your app!</Text>
        <StatusBar style="auto" />
      </View>
    </QueryClientProvider>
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
