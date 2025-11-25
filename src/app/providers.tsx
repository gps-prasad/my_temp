'use client';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import CustomThemeProvider from './lib/contextProviders/customThemeProvider';
import { BreadcrumbProvider } from './lib/contextProviders/breadcrumbContext';
import { ToastProvider } from './lib/contextProviders/toastContext';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { enGB } from 'date-fns/locale';

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <Provider store={store}>
      <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <CustomThemeProvider>
            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
            <ToastProvider>
              <BreadcrumbProvider>
                {children}
              </BreadcrumbProvider>
            </ToastProvider>
            </LocalizationProvider>
          </CustomThemeProvider>
      </AppRouterCacheProvider>
    </Provider>
  );
}
