// import { styled } from '@mui/material/styles';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { styled } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

// const CustomDateField = styled(DatePicker)(({ theme }) => ({
//   '& .MuiPickersInputBase-root': {
//     padding: '5px',
//   },
//   '& .MuiCalendarPicker-root': {
//     transform: 'scale(0.1) !important',
//   },
//   "& .MuiPickersOutlinedInput-notchedOutline": {
//     boxShadow: 'inset 0 .1rem 0 1px #E7E8E8',
//   },
//   '& .MuiPickersInputBase-sectionsContainer': {
//     width:'100%',
//     padding:'0px'
//   },
//   "& .MuiIconButton-root": {
//     padding:'0px',
//     margin:'0px'
//   },
//   "&.MuiFormControl-root, & .MuiPickersTextField-root": {
//     minWidth:'100% !important'
//   }
// }));

// export default CustomDateField;


const StyledDatePicker = styled(DatePicker)(({ theme }) => ({
    '& .MuiPickersInputBase-root': {
      marginTop:'3px',
      padding: '5px',
      height:'34px'
    },
    '& .MuiCalendarPicker-root': {
      transform: 'scale(0.1) !important',
    },
    "& .MuiPickersOutlinedInput-sectionsContainer": {
      fontSize:'14px',
    },
    "& .MuiPickersSectionList-root": {
      fontSize:'14px',
    },
    "& .MuiPickersOutlinedInput-notchedOutline": {
      boxShadow: 'inset 0 .1rem 0 1px #E7E8E8',
    },
    '& .MuiPickersInputBase-sectionsContainer': {
      width: '100%',
      padding: '0px',
    },
    "& .MuiIconButton-root": {
      padding: '0px',
      margin: '0px',
    },
  }));
  
  export default function CustomDateField(props:any) {
    return (
      <StyledDatePicker
        {...props}
        slotProps={{
          openPickerButton: {
            sx: {
              '& .MuiSvgIcon-root': {
                fontSize: '20px', 
              },
            }
          },
          popper: {
            sx: {
              zIndex: 2000,
              '& .MuiPaper-root': {
                backgroundColor: '#fefefe',
                scale:0.85,
                borderRadius: '4px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
              },
            },
          },
        }}
      />
    );
  }