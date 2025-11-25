import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  Button,
} from '@mui/material';
import Styles from './component11.module.css'; 
// import secStyles from '@/app/styles/component11.module.css'; // Updated import path and alias


export default function FieldSelector({ value, onChange, error, options=[] }: any) {
  const [available, setAvailable] = React.useState<string[]>([]);
  const [selectedAvailable, setSelectedAvailable] = React.useState<string[]>([]);
  const [selectedSelected, setSelectedSelected] = React.useState<string[]>([]);

  useEffect(() => {
    setAvailable(options.filter((opt:any) => !value.includes(opt)));
  }, [options, value]);

  const toggleSelection = (item: string, selectedList: string[], setSelected: (val: string[]) => void) => {
    setSelected(
      selectedList.includes(item)
        ? selectedList.filter((i) => i !== item)
        : [...selectedList, item]
    );
  };

  const handleAdd = () => {
    const newSelected = [...value, ...selectedAvailable];
    onChange(Array.from(new Set(newSelected)));
    setAvailable(available.filter((item) => !selectedAvailable.includes(item)));
    setSelectedAvailable([]);
  };

  const handleRemove = () => {
    const newAvailable = [...available, ...selectedSelected];
    setAvailable(newAvailable);
    onChange(value.filter((item: string) => !selectedSelected.includes(item)));
    setSelectedSelected([]);
  };

  return (
    <Box className={Styles.secContainer}>
      <Typography variant="subtitle1" className={Styles.secTitle}>Select Fields</Typography>
      <Box className={Styles.secListContainer}>
        {/* Available List */}
        <List className={`${Styles.secList} MuiInputBase-root`}>
          {available.map((item) => (
            <ListItem key={item} disablePadding>
              <ListItemButton
                selected={selectedAvailable.includes(item)}
                onClick={() => toggleSelection(item, selectedAvailable, setSelectedAvailable)}
                className={Styles.secListButton}
              >
                {item}
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {/* Action Buttons */}
        <Box className={Styles.secActionButtons}>
          <Button
            variant="outlined"
            onClick={handleAdd}
            disabled={selectedAvailable.length === 0}
          >
            &gt;&gt;
          </Button>
          <Button
            variant="outlined"
            onClick={handleRemove}
            disabled={selectedSelected.length === 0}
          >
            &lt;&lt;
          </Button>
        </Box>

        {/* Selected List */}
        <List className={`${Styles.secList} MuiInputBase-root`}>
          {value.map((item: string) => (
            <ListItem key={item} disablePadding>
              <ListItemButton
                selected={selectedSelected.includes(item)}
                onClick={() => toggleSelection(item, selectedSelected, setSelectedSelected)}
                className={Styles.secListButton}
              >
                {item}
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
      {error && <Typography color="error" variant="caption" className={Styles.secErrorText}>{error.message}</Typography>}
    </Box>
  );
}
