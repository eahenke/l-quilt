import { Provider } from 'react-redux';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { store } from './state/store.tsx';
import { UiComponentProvider } from './external/ui/components';
import { SidebarProvider } from './external/ui/components/core/sidebar.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <UiComponentProvider>
        <div className="h-full">
          <SidebarProvider className="h-full" open={true}>
            <App />
          </SidebarProvider>
        </div>
      </UiComponentProvider>
    </Provider>
  </StrictMode>
);
