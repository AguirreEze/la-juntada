import { AppBar, Toolbar, Typography } from '@mui/material';
import ThemeSwitcher from '../ThemeSwitcher';

export default function Appbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          La juntada
        </Typography>
        <ThemeSwitcher />
      </Toolbar>
    </AppBar>
  );
}
