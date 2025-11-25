import { useState } from "react";
import { IconButton, Menu, MenuItem, useTheme } from "@mui/material";
import ColorLensIcon from '@mui/icons-material/ColorLens';
import { Themes, useCustomThemeContext } from "../lib/contextProviders/customThemeProvider";
import styles from './component11.module.css'; // Import the CSS module

export default function ThemesButton() {
  const { setTheme } = useCustomThemeContext();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const theme = useTheme();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (selectedTheme: Themes) => { // Renamed parameter to avoid conflict
    setTheme(selectedTheme);
    setAnchorEl(null);
  };

  return (
    <div className={styles.buttonContainer}>
      <IconButton
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
        <ColorLensIcon className={styles.buttonIcon} style={{ color: theme.palette.common.white }} />
      </IconButton>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose(theme.palette.mode as Themes)} // Pass current theme mode on close without selection
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
        className={styles.buttonMenu}
      >
        <MenuItem onClick={() => handleClose('light')} className={styles.buttonMenuItem}>Light</MenuItem>
        <MenuItem onClick={() => handleClose('dark')} className={styles.buttonMenuItem}>Dark</MenuItem>
      </Menu>
    </div>
  );
}
