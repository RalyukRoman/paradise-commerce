import { focusManager, QueryClient } from '@tanstack/react-query';
import { AppState, Platform }        from 'react-native';
import type { AppStateStatus }       from 'react-native';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,            // 1 minute
      gcTime: 1000 * 60 * 60 * 24,     // 24 hours (aligned with queryPersister maxAge)
      retry: 1,
      refetchOnWindowFocus: true,
    },
    mutations: {
      retry: 0,
    },
  },
});

function onAppStateChange(status: AppStateStatus): void {
  if (Platform.OS !== 'web') {
    focusManager.setFocused(status === 'active');
  }
}

export function subscribeFocusManager(): () => void {
  const subscription = AppState.addEventListener('change', onAppStateChange);

  return () => {
    subscription.remove();
  };
}
