"use client"
import { IconButton, Menu, MenuItem, Stack, useTheme } from "@mui/material";
import Button from '@mui/material/Button';
import React, { useState } from 'react';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useRecordContext } from "../_context";
import { useCustomUiActions } from "@/app/hooks/customUiActions";
import HorizontalStepper from "@/app/components/horizontalStepper";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import styles from '@/app/styles/recordHeader.module.css';

export const Content = (recordDetails:{recordName:string,pageLayout:string}) => {
    const theme = useTheme();
    const { handleSave, handleDelete } = useRecordContext();
    const [openStateMenu,setOpenStateMenu] = useState(false);
    const {createUIAction} = useCustomUiActions();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };
    const isTree = recordDetails.pageLayout === 'treeView';
      return (
        <div
        className={`${styles.header} ${isTree ? styles.borderBottom : ''}`}
      >
        <div className={styles.inner}>
          <div className={styles.topRow}>
            <h2 className={styles.title}>
              {recordDetails.recordName} Record
            </h2>
  
            <div className={styles.actions}>
              <Button size="small" variant="contained" onClick={handleSave}>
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
                <MenuItem onClick={() => handleDelete(recordDetails.recordName)}>
                  Delete
                </MenuItem>
              </Menu>
            </div>
          </div>
  
          <div className={styles.infoRow}>  
            <p className={styles.infoText}>
              Business owner
              <span className={styles.infoSpan}>Josh Labelle</span>
            </p>
  
            <p className={styles.infoText}>
              State
              <span className={styles.infoSpan}>
                Review for monitor
                <button
                  className={styles.toggleBtn}
                  onClick={() => setOpenStateMenu(prev => !prev)}
                >
                  <ArrowDropDownIcon
                    color="primary"
                    className={`${styles.arrowIcon} ${
                      openStateMenu ? styles.rotated : ''
                    }`}
                  />
                </button>
              </span>
            </p>
          </div>
  
          {openStateMenu && (
            <div className={styles.stepperWrap}>
              <div className={styles.stepperInner}>
                <HorizontalStepper />
              </div>
            </div>
          )}
        </div>
      </div>
  
      )
    }