import React, { useEffect, useState } from 'react';
import { useController, useFormContext } from 'react-hook-form';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';
import { MenuItem } from '@mui/material';
import CheckIcon from "@mui/icons-material/Check";
import CustomTextField from '../forms/customTextField';
import { useTheme } from '@mui/material/styles';
interface Option {
  key: string;
  label: string;
}

interface AsyncAutocompleteMultiSelectProps {
  name: string;
  label: string;
  fetchOptions: (subject: string) => Promise<any[]>;
}

const AsyncAutocompleteMultiSelect: React.FC<AsyncAutocompleteMultiSelectProps> = ({ name, fetchOptions }) => {
  const theme = useTheme();
  const { control } = useFormContext();
  const {
    field: { onChange, value },
    fieldState: { error },
  } = useController({
    name,
    control,
  });
  const [open, setOpen] = useState(false);
  const [textInput,setTextInput] = useState<string>('');
  const [options, setOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setOptions([]);
      return;
    }
    let active = true;
    setLoading(true);
    
    fetchOptions(textInput).then((data) => {
      if (active) {
        setOptions(data);
        setLoading(false);
      }
    });

    const timer = setTimeout(()=>{
        fetchOptions(textInput).then((data) => {
          if (active) {
            setOptions(data);
            setLoading(false);
          }
        });
    },500)

    return () => {
      active = false;
      clearTimeout(timer)
    };
  }, [open, fetchOptions,textInput]);

  return (
    <Autocomplete
      multiple
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      disableCloseOnSelect
      isOptionEqualToValue={(option, val) => option.key === val?.key}
      getOptionLabel={(option) => option.label || ''}
      options={options || []}
      loading={loading}
      value={value || []}
      onChange={(_, data) => onChange(data)}
      ListboxProps={{
        style:{
          fontSize:'14px',
          maxHeight: '200px',
          overflow: 'auto',
        }
      }}
      renderOption={(props, option, { selected }) => (
        <>{!selected && <MenuItem
          value={option}
          sx={{ justifyContent: "space-between" }}
          {...props}
        >
          {option?.label}
        </MenuItem>}</>
      )}
      renderInput={(params) => (
        <CustomTextField
          sx={{
            "& .MuiInputBase-root": {
              padding:'0px'
            },
            "& .MuiOutlinedInput-input": {
              padding:'5px !important'
            },
            "& .MuiChip-root": {
              backgroundColor: '#f0f0fb',
              color: '#000 !important',
              height:'26px',
              fontSize: '12px',           
            },
            "& .MuiChip-deleteIcon": {
              fontSize:'18px',
              color:`${theme.palette.primary.light} !important`,
              "&:hover": {
                color: `${theme.palette.primary.main} !important`,
              },
            },
            "& .MuiAutocomplete-clearIndicator": {
              color:theme.palette.primary.main
            },
          }}
          {...params}
          onChange={(e)=>setTextInput(e.target.value)}
          error={!!error}
          helperText={error?.message}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
        <>
          {loading && <CircularProgress size={20} />}
          {params.InputProps.endAdornment}
        </>
            ),
          }}
        />
      )}
    />
  );
};

export default AsyncAutocompleteMultiSelect;