import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import Layout from './components/Layout/Layout.tsx';
import { ThemeContextProvider } from './context/theme.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeContextProvider>
      <Layout>
        <App />
      </Layout>
    </ThemeContextProvider>
  </StrictMode>,
);
