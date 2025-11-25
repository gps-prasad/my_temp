import Link from "next/link";

import { Button, IconButton, Menu, MenuItem, useTheme } from "@mui/material";
import { useState } from "react";
import TranslateIcon from '@mui/icons-material/Translate';

export default function Languages() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const theme = useTheme()
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
        <IconButton
            id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
        >
            <TranslateIcon fontSize="small" style={{color:theme.palette.common.white}}/>
        </IconButton>
        <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            MenuListProps={{
            'aria-labelledby': 'basic-button',
            }}
        >
            <MenuItem onClick={handleClose}><Link rel="alternate" href="http://localhost:3000" hrefLang="x-default" >Default</Link></MenuItem>
            <MenuItem onClick={handleClose}><Link rel="alternate" href="http://localhost:3000" hrefLang="en" >English</Link></MenuItem>
            <MenuItem onClick={handleClose}><Link rel="alternate" href="http://localhost:3000/ar" hrefLang="ar" >Arab</Link></MenuItem>
            <MenuItem onClick={handleClose}><Link rel="alternate" href="http://localhost:3000/fr" hrefLang="fr" >french</Link></MenuItem>
            <MenuItem onClick={handleClose}><Link rel="alternate" href="http://localhost:3000/tel" hrefLang="tel" >Telugu</Link></MenuItem>
        </Menu>

    </div>
  );
}
