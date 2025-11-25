import React from 'react';
import { InputLabel } from '@mui/material';
import styles from './formc.module.css'; // Import the CSS Module

const CustomInputLabel = (props: any) => {
  return (
    <InputLabel {...props} className={`${styles.inputLabel} ${props.className || ''}`}>
      {props.children}
    </InputLabel>
  );
};

export default CustomInputLabel;