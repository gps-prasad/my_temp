'use client';

import React from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';
import { Typography, MenuItem, FormHelperText } from '@mui/material';
import { TestInfoFormValues } from '@/app/types/questionary';

import CustomTextField from '@/app/components/forms/customTextField';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import CustomSelect from '@/app/components/forms/customSelect';
import CustomRichTextEditor from '@/app/components/richTextEditor/editor';

import formStyles from '@/app/styles/forms.module.css';
import WatchList from '@/app/components/ui/watchList';

const classOptions = ['6th', '7th', '8th', '9th', '10th'];
const sectionOptions = ['A', 'B', 'C'];
const testTypeOptions = ['weekly test', 'monthly test', 'final exam'];

export default function QuestionaryDetails({
  formMethods,
}: {
  formMethods: UseFormReturn<TestInfoFormValues>;
}) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = formMethods;

  const onSubmit = (data: any) => {
    console.log('Collected testInfo:', data);
  };

  return (
    <div className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Question paper
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)} id="details-form" className={formStyles.form}>
        {/* Title */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Name</CustomInputLabel>
          <Controller
            name="Name"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                error={!!errors.Name}
                helperText={errors.Name?.message}
              />
            )}
          />
        </div>

        {/* Class */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Class</CustomInputLabel>
          <Controller
            name="class"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} fullWidth error={!!errors.class}>
                {classOptions.map((cls) => (
                  <MenuItem key={cls} value={cls}>
                    {cls}
                  </MenuItem>
                ))}
              </CustomSelect>
            )}
          />
          {errors.class && <FormHelperText error>{errors.class.message}</FormHelperText>}
        </div>

        {/* Section */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Section</CustomInputLabel>
          <Controller
            name="section"
            control={control}
            render={({ field }) => (
              <WatchList {...field} value={[]} onChange={field.onChange}/>
            )}
          />
          {errors.section && <FormHelperText error>{errors.section.message}</FormHelperText>}
        </div>

        {/* Subject */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Subject</CustomInputLabel>
          <Controller
            name="subject"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                error={!!errors.subject}
                helperText={errors.subject?.message}
              />
            )}
          />
        </div>

        {/* Chapter */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Chapter</CustomInputLabel>
          <Controller
            name="chapter"
            control={control}
            render={({ field }) => (
              <WatchList {...field} value={[]} onChange={field.onChange}/>
            )}
          />
        </div>

        {/* Total Marks */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Total marks</CustomInputLabel>
          <Controller
            name="totalMarks"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                type="number"
                error={!!errors.totalMarks}
                helperText={errors.totalMarks?.message}
              />
            )}
          />
        </div>

        {/* Allocated Time */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Allocated time</CustomInputLabel>
          <Controller
            name="allocatedTime"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                placeholder="e.g. 40 min"
                error={!!errors.allocatedTime}
                helperText={errors.allocatedTime?.message}
              />
            )}
          />
        </div>

        {/* Test Type */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Test type</CustomInputLabel>
          <Controller
            name="testType"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} fullWidth error={!!errors.testType}>
                {testTypeOptions.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </CustomSelect>
            )}
          />
          {errors.testType && <p className="text-sm text-red-600 mt-1">{errors.testType.message}</p>}
        </div>

        {/* General Instructions */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>General instructions</CustomInputLabel>
          <Controller
            name="generalInstructions"
            control={control}
            render={({ field }) => (
              <CustomRichTextEditor
                placeholder="General Instructions"
                value={field.value || ''}
                enableMenuBar={true}
                onChange={field.onChange}
              />
            )}
          />
          {errors.generalInstructions && (
            <p className="text-sm text-red-600 mt-1">{errors.generalInstructions.message}</p>
          )}
        </div>
      </form>
    </div>
  );
}