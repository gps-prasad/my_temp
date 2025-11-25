import { styled } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const StyledDatePicker = styled(DatePicker)(({ theme }) => ({
    '& .MuiPickersInputBase-root': {
      fontSize:'14px',
      padding: '5px',
      height: '38px',
    },
    '& .MuiCalendarPicker-root': {
      transform: 'scale(0.1) !important',
    },
    "& .MuiPickersOutlinedInput-sectionsContainer": {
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
    "&.MuiFormControl-root, & .MuiPickersTextField-root": {
      minWidth: '0% !important',
    },
  }));
  
  export default function CustomDateField(props:any) {
    return (
      <StyledDatePicker
        {...props}
        slotProps={{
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
  