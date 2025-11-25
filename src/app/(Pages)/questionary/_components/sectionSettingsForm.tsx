'use client';

import React from 'react';
import {
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { useForm, Controller, Control, FieldErrors } from 'react-hook-form';
import { Section } from '@/app/types/questionary';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import CustomSelect from '@/app/components/forms/customSelect';
import CustomTextField from '@/app/components/forms/customTextField';

const qTypeOptions = [
  { label: 'Multiple Choice', value: 'MCQ' },
  { label: 'Fill in the Blanks', value: 'blanks' },
  { label: 'True or False', value: 'truefalse' },
  { label: 'Short Answer', value: 'short' },
];

export default function SectionSettingsForm({control,errors,settingsSectionSubmitted}:{control:Control<Section, any, any>,errors:FieldErrors<Section>,settingsSectionSubmitted:any}) {

  return (
    // <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-6 py-0" style={{borderColor: theme.palette.borderColor}}>
    <div className='shadow rounded-lg bg-white mb-[16px]'>
      <div className="flex space-x-2 w-[100%]">
        
        <div className="input-field p-3 flex-1 flex items-center space-x-1">
          <CustomInputLabel className='flex-1'>Question type *</CustomInputLabel>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <>
              <CustomSelect
              {...field}
              size='small'
              fullWidth
              onBlur={settingsSectionSubmitted}
              error={!!errors.type}
              className='flex-1 connect-selectField-sm'
              inputProps={{
                name: 'type',
                id: 'uncontrolled-native',
              }}
              renderValue={(selected:any) => {
                console.log(selected)
                if (selected === "") {
                  return <em>Select type</em>;
                }
    
                return <>{selected}</>;
              }}
            >
            <MenuItem value={""} disabled className="connect-selectField-sm"><em>Select type</em></MenuItem>
              {qTypeOptions.map((option)=>(
                <MenuItem key={option.value} value={option.value} className="connect-selectField-sm">{option.label}</MenuItem>
              ))}
            </CustomSelect>
            <FormHelperText error>{errors.type?.message}</FormHelperText>
            </>
            )}
          />
        </div>
        <div className='min-h-[100%] my-3 w-[1.5px] max-w-[1.5px] bg-slate-300'></div>
        <div className="input-field p-3 flex-1 flex items-center space-x-1">
          <CustomInputLabel className='flex-1'>Total questions *</CustomInputLabel>
          <Controller
            name="numberOfQuestions"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                type="number"
                size="small"
                onBlur={settingsSectionSubmitted}
                variant="outlined"
                className='flex-1 connect-inputField-sm'
                fullWidth
                error={!!errors.numberOfQuestions}
                helperText={errors.numberOfQuestions?.message}
                placeholder="Enter the number of questions"
              />
            )}
          />
        </div>
        <div className='min-h-[100%] my-3 w-[1.5px] max-w-[1.5px] bg-slate-300'></div>
        <div className="input-field p-3 flex-1 flex items-center space-x-1">
          <CustomInputLabel className='flex-1'>Question marks *</CustomInputLabel>
          <Controller
            name="marksPerQuestion"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                onBlur={settingsSectionSubmitted}
                type="number"
                size="small"
                variant="outlined"
                className='flex-1 connect-inputField-sm'
                fullWidth
                error={!!errors.marksPerQuestion}
                helperText={errors.marksPerQuestion?.message}
                placeholder="Enter marks per question"
              />
            )}
          />
        </div>

      </div>
      <div className="input-field px-3 pt-0 pb-3 flex-1 flex flex-col items-center space-x-1">
      <CustomInputLabel className='self-start'>Section instructions</CustomInputLabel>
      <Controller
        name="instructions"
        control={control}
        render={({ field }) => (
          <CustomTextField
          {...field}
          type="text"
          multiline
          minRows={2}
          maxRows={2}
          size="small"
          onBlur={settingsSectionSubmitted}
          variant="outlined"
          className='flex-1'

          fullWidth
          error={!!errors.instructions}
          helperText={errors.instructions?.message}
          placeholder="Write down the section instructions ..."
        />
        )}
      />
    </div>
    </div>
    // </form>
  );
}
