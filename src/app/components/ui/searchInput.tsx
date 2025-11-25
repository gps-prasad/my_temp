import React from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { useTheme } from '@mui/material';
import styles from './ui.module.css'; // Import the CSS Module

export default function SearchInput() {
  const theme = useTheme(); // theme is not directly used in the styles here, but kept for context.

  return (
    <div className={styles.serchContainer}>
      <input
        className={styles.serchInput}
      />
      <button onClick={(e) => { e.stopPropagation() }} className={styles.serchButton}>
        <SearchIcon color='primary' fontSize='small' />
      </button>
    </div>
  );
}
