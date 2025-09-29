import { DarkMode, LightMode } from '@mui/icons-material';
import { Box } from '@mui/material';
import { useThemeContext } from '../../context/theme';
import useSx from './sx';

export default function ThemeSwitcher() {
  const { mode, toggleTheme } = useThemeContext();
  const sx = useSx();

  return (
    <Box
      sx={sx.rail}
      onClick={toggleTheme}
      role="button"
      tabIndex={0}
      aria-pressed={mode === 'dark'}
    >
      <Box sx={sx.iconContainer}>
        {mode === 'dark' ? (
          <LightMode sx={sx.icon} />
        ) : (
          <DarkMode sx={sx.icon} />
        )}
      </Box>
    </Box>
  );
}
