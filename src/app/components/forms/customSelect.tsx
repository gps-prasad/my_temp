'use client';

import { styled } from '@mui/material/styles';
import Select from '@mui/material/Select';

const StyledSelect = styled(Select)(({ theme }) => ({
  '&.MuiInputBase-root': {
    borderRadius: '4px',
    marginTop: '3px',
    fontSize: '14px',
    lineHeight: '24px',
    boxShadow: 'inset 0 .1rem 0 1px #E7E8E8',
    color: 'black',
    height: '34px',
    backgroundColor: 'white',
    '&:hover:not(.Mui-focused)': {
      backgroundColor: '#f0f0fb',
    },
  },
  "& .Mui-disabled .MuiOutlinedInput-notchedOutline": {
    border:'0px solid #e5e4e9'
  },
  '&.MuiOutlinedInput-root': {
    borderRadius: '4px',
  },
  '&.Mui-disabled': {
    backgroundColor: '#e5e4e9',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#ccc',
  },
  '&:hover .MuiOutlinedInput-notchedOutline:not(.Mui-disabled)': {
    borderColor: '#6e71d1',
  },
  '& .MuiSelect-select': {
    padding: '5px',
    height: '24px',
    borderRadius: 'inherit',
    color: 'black',
    backgroundColor: 'transparent',
  },
  '& .MuiSelect-icon': {
    color: 'black',
  },
}));

const CustomSelect = (props:any) => (
  <StyledSelect
    MenuProps={{
      PaperProps: {
        sx: {
          backgroundColor: '#fff',
          maxHeight: 200,
          mt: 0.5,
          boxShadow: 3,
          '& .MuiMenuItem-root': {
            fontSize: '14px',
            paddingY: '8px',
          },
        },
      },
    }}
    {...props}
  />
);



export default CustomSelect;
