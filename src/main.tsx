import { Provider } from 'react-redux';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { store } from './state/store.tsx';
import { UiComponentProvider } from './external/ui/components';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <UiComponentProvider>
        <App />
      </UiComponentProvider>
    </Provider>
  </StrictMode>
);
