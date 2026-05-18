import { type ReactNode } from 'react';
import { ThemeProvider } from './theme-provider';
import { RootLayout, ErrorBoundary } from '~/components/layout';
import { ReduxProvider } from '~/redux';

interface ProvidersProps {
  children: ReactNode;
}

/**
 * Application providers composition
 * Wraps the app with all necessary context providers
 *
 * Order: ErrorBoundary > Redux > Theme > Layout
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <ErrorBoundary>
      <ReduxProvider>
        <ThemeProvider defaultTheme="system" storageKey="app-theme">
          <RootLayout>{children}</RootLayout>
        </ThemeProvider>
      </ReduxProvider>
    </ErrorBoundary>
  );
}

export { ThemeProvider, useTheme } from './theme-provider';
