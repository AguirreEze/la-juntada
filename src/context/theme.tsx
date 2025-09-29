import React, { createContext, useContext, useMemo, useState } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import darkTheme from '../styles/theme/dark.theme';
import lightTheme from '../styles/theme/light.theme';

type Theme = 'light' | 'dark';

function getPreferedOsTheme() {
  const savedPreferedTheme = window.localStorage.getItem(
    'preferedTheme',
  ) as Theme | null;
  if (savedPreferedTheme === 'dark' || savedPreferedTheme === 'light')
    return savedPreferedTheme;

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

const getTheme = (mode: Theme) => {
  return mode === 'light' ? lightTheme : darkTheme;
};

const ThemeContext = createContext<{
  mode: Theme;
  toggleTheme: () => void;
}>({
  mode: 'light',
  toggleTheme: () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export const useThemeContext = () => {
  const values = useContext(ThemeContext);
  if (values === null) {
    throw new Error('useTheme must be used within a ThemeContextProvider');
  }

  return values;
};

export const ThemeContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mode, setMode] = useState<Theme>(getPreferedOsTheme());

  const toggleTheme = () => {
    const newTheme = mode === 'light' ? 'dark' : 'light';
    setMode(newTheme);
    window.localStorage.setItem('preferedTheme', newTheme);
  };

  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};
