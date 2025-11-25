import React, { useEffect, useState } from 'react';
import { useController, useFormContext } from 'react-hook-form';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';
import { IconButton, InputAdornment } from '@mui/material';
import InfoOutlineIcon from '@mui/icons-material/InfoOutlined'
import CustomTextField from './customTextField';

interface Option {
  key: string;
  label: string;
}

interface AsyncAutocompleteProps {
  name: string;
  label: string;
  fetchOptions: (subject: string) => Promise<any[]>;
}

const AsyncAutocomplete: React.FC<AsyncAutocompleteProps> = ({ name, fetchOptions }) => {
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
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      disableClearable
      isOptionEqualToValue={(option, val) => option.key === val?.key}
      getOptionLabel={(option) => option.label}
      options={options}
      loading={loading}
      value={value || null}
      onChange={(_, data) => onChange(data)}
      ListboxProps={{
        style:{
          fontSize:'14px',
          maxHeight: '200px',
          overflow: 'auto',
        }
      }}
      renderInput={(params) => (
        <CustomTextField
          sx={{
            "& .MuiInputBase-root": {
              fontSize:'1rem',
              padding:'0px',
              height:'38px'
            },
            "& .MuiOutlinedInput-input": {
              padding:'5px !important',
              height:'38px'
            }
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
          {value && (
            <InputAdornment position="end">
              <IconButton onClick={() => alert(`Selected: ${value.label}`)} edge="end">
                <InfoOutlineIcon fontSize='small'/>
              </IconButton>
            </InputAdornment>
          )}
          {params.InputProps.endAdornment}
        </>
            ),
          }}
        />
      )}
    />
  );
};

export default AsyncAutocomplete;