import { styled } from '@mui/material/styles';
import { TimeField } from '@mui/x-date-pickers/TimeField';

const ConnectTimeField = styled(TimeField)(({ theme }) => ({
  '& .MuiPickersInputBase-root': {
    borderRadius: '4px',
    padding:'5px',
    height:'34px',
    marginTop: '3px',
    fontSize: '14px',
    boxShadow: 'inset 0 .1rem 0 1px #E7E8E8',
    color: '#000 !important',
    backgroundColor: 'white',
    '&:hover:not(.Mui-focused)': {
      backgroundColor: '#f0f0fb',
    }
  },  
  "& .MuiPickersSectionList-root":{
    padding:'0px',
    width:'120px'
  },
  "& .MuiInputBase-root .Mui-disabled": {
    backgroundColor: "#e5e4e9",
  },
  "& .Mui-disabled .MuiOutlinedInput-notchedOutline": {
    border:'0px solid #e5e4e9'
  },

  '& .MuiPickersInputBase-root:hover': {
    '& .MuiPickersOutlinedInput-notchedOutline': {
      borderColor: '#6e71d1',
    },
  },
}));

export default ConnectTimeField;