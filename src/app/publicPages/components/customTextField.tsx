import { styled } from '@mui/material/styles';
import TextField from '@mui/material/TextField';

const CustomTextField = styled(TextField)(({ theme }) => ({
  '& .MuiInputBase-root': {
    borderRadius: '4px',
    marginTop: '3px',
    fontSize: '1rem',
    boxShadow: 'inset 0 .1rem 0 1px #E7E8E8',
    color: 'black',
    backgroundColor: 'white',
    '&:hover:not(.Mui-focused)': {
      backgroundColor: '#f0f0fb', // Your very light color
    }
  },  
  "& .MuiInputBase-root .Mui-disabled": {
    backgroundColor: "#e5e4e9",
  },
  "& .Mui-disabled .MuiOutlinedInput-notchedOutline": {
    border:'0px solid #e5e4e9'
  },

  '& .MuiInputBase-input': {
    padding: '5px',
    height: '28px',
    borderRadius: 'inherit',
    color: 'black',
    backgroundColor: 'transparent',
  },
  '& .MuiInputBase-multiline': {
    padding:'0px'
  },
  '& .MuiOutlinedInput-root': {
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#6e71d1',
    },
  },
}));

export default CustomTextField;
