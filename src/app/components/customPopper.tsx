'use client';

import React, { useState, useRef } from 'react';
import { Popper, ClickAwayListener, Paper, Grow } from '@mui/material';

import styles from './component11.module.css'; // Import the CSS Module

type TriggerType = 'click' | 'hover';

interface CustomPopperProps {
  buttonContent: React.ReactNode;
  popperContent: React.ReactNode;
  placement?: 'top' | 'bottom' | 'right' | 'left' | 'top-start' | 'bottom-start';
  trigger?: TriggerType;
}

const CustomPopper: React.FC<CustomPopperProps> = ({
  buttonContent,
  popperContent,
  placement = 'bottom-start',
  trigger = 'click',
}) => {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLSpanElement>(null);

  const handleClickToggle = () => {
    if (trigger === 'click') {
      setOpen((prev) => !prev);
    }
  };

  const handleMouseEnter = () => {
    if (trigger === 'hover') {
      setOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (trigger === 'hover') {
      setOpen(false);
    }
  };

  const handleClose = (event: MouseEvent | TouchEvent) => {
    if (anchorRef.current && anchorRef.current.contains(event.target as Node)) {
      return;
    }
    setOpen(false);
  };

  return (
    <>
      <span
        ref={anchorRef}
        onClick={handleClickToggle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={styles.popperTrigger} // Apply the trigger class
      >
        {buttonContent}
      </span>
      <Popper
        open={open}
        anchorEl={anchorRef.current}
        placement={placement}
        transition
        disablePortal
        sx={{ zIndex: 2000 }} // zIndex is best kept as sx prop for Popper's layering context
        modifiers={[
          {
            name: 'offset',
            options: {
              offset: [0, 8],
            },
          },
        ]}
      >
        {({ TransitionProps }) => (
          <Grow {...TransitionProps}>
            <Paper
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              elevation={4}
              className={styles.popperPaper} // Apply paper class if specific styles are needed
            >
              <ClickAwayListener onClickAway={handleClose}>
                {/* The div directly wrapping popperContent could have a class if needed */}
                <div>{popperContent}</div>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  );
};

export default CustomPopper;
