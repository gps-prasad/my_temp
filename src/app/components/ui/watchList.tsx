
import React, { useState } from 'react';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import ClearIcon from '@mui/icons-material/Clear';
import InfoOutlineIcon from '@mui/icons-material/InfoOutlined';
import GroupsIcon from '@mui/icons-material/Groups';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import HttpsOutlinedIcon from '@mui/icons-material/HttpsOutlined';
import { useTheme } from '@mui/material';
import SearchInput from './searchInput';
import styles from './ui.module.css';
import CustomTextField from '../forms/customTextField';

export default function WatchList({value, onChange}: {value: string[], onChange: (value: string[]) => void}) {
  const theme = useTheme();
  const [isLocked, setIsLocked] = useState(true);
  const [selectedItems, setSelectedItems] = useState<Record<string, boolean>>({});
  const [selectedItem, setSelectedItem] = useState('');

  const handleDelete = () => {
    const items = value.filter(item => !selectedItems[item]);
    setSelectedItem('');
    setSelectedItems({});
    onChange(items);
  };

  const handleClick = (item: string) => {
    if (selectedItem === item) {
      setSelectedItem('');
      setSelectedItems(prev => ({ ...prev, [item]: false }));
    } else {
      setSelectedItem(item);
      setSelectedItems(prev => ({ ...prev, [item]: true }));
    }
  };

  return (
    <React.Fragment>
      {isLocked ? (
        <div className={styles['watch-locked-container']}>
          <button
            onClick={() => setIsLocked(false)}
            className={styles['watch-lock-button']}
            style={{ borderColor: theme.palette.primary.main }}
          >
            <HttpsOutlinedIcon color='primary' fontSize='small' />
          </button>
          {value.map((item, index) => (
            <span
              key={index}
              className={`${styles['watch-item']} ${selectedItems[item] || selectedItem === item ? styles['watch-item-selected'] : ''}`}
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <div className={styles['watch-unlocked-grid']}>
          <div className={styles['watch-items-list-container']}>
            <div className={styles['watch-items-list']}>
              {value.map((item, index) => (
                <p
                  key={index}
                  className={`${styles['watch-item']} ${selectedItems[item] || selectedItem === item ? styles['watch-item-selected'] : ''}`}
                  onClick={() => handleClick(item)}
                  style={{ backgroundColor: `${selectedItems[item] || selectedItem === item ? theme.palette.primary.light : ''}` }}
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
          <button type='button' className={`${styles['watch-action-button']} ${styles['watch-action-button-add']}`} style={{ borderColor: theme.palette.primary.main }}>
            <PersonAddAltIcon color='primary' fontSize='small' />
          </button>
          <button type='button' onClick={handleDelete} className={`${styles['watch-action-button']} ${styles['watch-action-button-clear']}`} style={{ borderColor: theme.palette.primary.main }}>
            <ClearIcon color='primary' fontSize='small' />
          </button>
          <button type='button' className={`${styles['watch-action-button']} ${styles['watch-action-button-info']}`} style={{ borderColor: theme.palette.primary.main }}>
            <InfoOutlineIcon color='primary' fontSize='small' />
          </button>
          <button type='button' className={`${styles['watch-action-button']} ${styles['watch-action-button-groups']}`} style={{ borderColor: theme.palette.primary.main }}>
            <GroupsIcon color='primary' fontSize='small' />
          </button>
          <button type='button' onClick={() => setIsLocked(true)} className={`${styles['watch-action-button']} ${styles['watch-action-button-lock-open']}`} style={{ borderColor: theme.palette.primary.main }}>
            <LockOpenIcon color='primary' fontSize='small' />
          </button>
          <div className={styles['watch-search-input-container']}>
            <SearchInput />
          </div>
        </div>
      )}
    </React.Fragment>
  );
}
