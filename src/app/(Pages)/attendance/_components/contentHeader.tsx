"use client"
import { IconButton, Menu, MenuItem, Stack, useTheme } from "@mui/material";
import Button from '@mui/material/Button';
import React, { useState } from 'react';
import HorizontalStepper from "@/app/components/horizontalStepper";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import styles from '@/app/styles/recordHeader.module.css';
import CustomSelect from "@/app/components/forms/customSelect";

export const Content = ({stickyDays,setStickyDays,stickyContainers}:{stickyDays:number,setStickyDays:React.Dispatch<React.SetStateAction<number>>,stickyContainers:number[]}) => {
    const [openStateMenu,setOpenStateMenu] = useState(false);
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
        className={`${styles.header}`}
      >
        <div className={styles.inner}>
          <div className={styles.topRow}>  
          <div className={styles.infoRow}>  
            <p className={styles.infoText}>
                Class
              <span className={styles.infoSpan}>8</span>
            </p>
            <p className={styles.infoText}>
                Section
              <span className={styles.infoSpan}>B</span>
            </p>
            <p className={styles.infoText}>
                Academic year
              <span className={styles.infoSpan}>2024-25</span>
            </p>
            <p className={styles.infoText}>
                Month
              <span className={styles.infoSpan}>July</span>
            </p>
            <div className={styles.infoText}>&nbsp;
              <span className={styles.infoSpan}>
              <CustomSelect size="small" className='connect-selectField-sm' onChange={(e:any)=>setStickyDays(e.target.value)} value={stickyDays}>
                {stickyContainers.map((item,index)=>{
                    return <MenuItem value={item}>{item}</MenuItem>
                })}
              </CustomSelect>
              </span>
            </div>
          </div>
            <div className={styles.actions}>
              <Button size="small" variant="contained" onClick={()=>{}}>
                Save
              </Button>
            </div>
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