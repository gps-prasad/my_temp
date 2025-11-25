"use client"
import { IconButton, Menu, MenuItem, Stack, useTheme } from "@mui/material";
import Button from '@mui/material/Button';
import React, { useState } from 'react';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useCustomUiActions } from "@/app/hooks/customUiActions";
import styles from '@/app/styles/recordHeader.module.css';

export const Content = (recordDetails:{recordName:string}) => {
    const {createUIAction} = useCustomUiActions();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };
      return (
        <div
        className={`${styles.header} ${styles.borderBottom}`}
        >
        <div className={styles.inner}>
          <div className={styles.topRow}>
            <h2 className={styles.title}>
              {recordDetails.recordName}
            </h2>
  
            <div className={styles.actions}>
              <Button size="small" variant="contained" onClick={()=>console.log('save client script')}>
                Save
              </Button>
              <IconButton
                id="demo-positioned-button"
                aria-controls={open ? 'demo-positioned-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
                className={styles.moreButton}
              >
                <MoreHorizIcon />
              </IconButton>
  
              <Menu
                id="demo-positioned-menu"
                aria-labelledby="demo-positioned-button"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              >
                <MenuItem onClick={()=>console.log('delete client script')}>
                  Delete
                </MenuItem>
              </Menu>
            </div>
          </div>
        </div>
      </div>
      )
    }