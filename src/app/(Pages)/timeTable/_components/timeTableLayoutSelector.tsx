import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ViewWeekIcon from '@mui/icons-material/ViewWeek';
import TodayIcon from '@mui/icons-material/Today';
import { ListItemIcon, ListItemText, Typography } from '@mui/material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { useTimeTableContext } from './_context';

export default function TimeTableLayoutSelector() {
  const {displayDays, setDisplayDays} = useTimeTableContext()
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const viewModeOptions = [
    { label: "Week", value: 7, icon: <ViewWeekIcon sx={{fontSize:'16px'}} color='primary' /> },
    { label: "Day", value: 1, icon: <TodayIcon sx={{fontSize:'16px'}} color='primary' /> },
    { label: "Three Day", value: 6, icon: <CalendarTodayIcon sx={{fontSize:'16px'}} color='primary'/> },
  ];
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (event: React.MouseEvent<HTMLElement>) => {
    const value = event.currentTarget.getAttribute('data-value');
    if (value) setDisplayDays(Number(value))
    setAnchorEl(null);
  };
  const selectedOption = viewModeOptions.find((opt) => opt.value === displayDays);
  return (
    <div>
      <Button
        id="fade-button"
        aria-controls={open ? 'fade-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        endIcon={<ArrowDropDownIcon/>}
        style={{ display: 'flex', alignItems: 'center',justifySelf:'center' }}
      >
        <ListItemIcon style={{ minWidth: 24 }}>{selectedOption?.icon}</ListItemIcon>
        <Typography sx={{fontSize:'0.8125rem',lineHeight:1,fontWeight:500}}>{selectedOption?.label}</Typography>
      </Button>
      <Menu
        id="fade-menu"
        slotProps={{
          list: {
            'aria-labelledby': 'fade-button',
          },
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
      {viewModeOptions.map((option) => (
        <MenuItem onClick={handleClose} key={option.value} data-value={option.value} value={option.value}>
          <ListItemIcon style={{ minWidth: 24 }}>{option.icon}</ListItemIcon>
          <ListItemText primary={option.label} />
        </MenuItem>
      ))}
      </Menu>
    </div>
  );
}
