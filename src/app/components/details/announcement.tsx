'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

import {
  Button,
  Container,
  FormControl,
  FormControlLabel,
  Checkbox,
  MenuItem,
  FormHelperText,
} from '@mui/material';

import CustomTextField from '@/app/components/forms/customTextField';
import CustomSelect from '@/app/components/forms/customSelect';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import CustomRichTextEditor from '../richTextEditor/editor';
import formStyles from '@/app/styles/forms.module.css';

const noticeSchema = Yup.object({
  to: Yup.string().required('Recipient is required'),
  subject: Yup.string().required('Subject is required'),
  noticeType: Yup.string().required('Notice type is required'),
  importance: Yup.string().required('Importance is required'),
  body: Yup.string().required('Notice content is required'),
  sendEmail: Yup.boolean(),
  sendWhatsapp: Yup.boolean(),
});

const importanceLevels = ['High', 'Medium', 'Low'];
const noticeTypes = ['General', 'Holiday', 'Urgent', 'Event', 'Exam'];

export default function AnnouncementsForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(noticeSchema),
    defaultValues: {
      to: '',
      subject: '',
      noticeType: '',
      importance: '',
      body: '',
      sendEmail: false,
      sendWhatsapp: false,
    },
  });

  const onSubmit = (data: any) => {
    console.log('Notice submitted:', data);
  };

  return (
    <Container className={formStyles.formContainer}>
      <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>
        {/* To */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>To</CustomInputLabel>
          <Controller
            name="to"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                placeholder="Recipient"
                error={!!errors.to}
                helperText={errors.to?.message}
              />
            )}
          />
        </div>

        {/* Subject */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Subject</CustomInputLabel>
          <Controller
            name="subject"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                placeholder="Enter notice subject"
                error={!!errors.subject}
                helperText={errors.subject?.message}
              />
            )}
          />
        </div>

        {/* Type */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Type</CustomInputLabel>
          <FormControl fullWidth variant="outlined" error={!!errors.noticeType}>
            <Controller
              name="noticeType"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field} displayEmpty>
                  <MenuItem value="" disabled>
                    Select type
                  </MenuItem>
                  {noticeTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.noticeType?.message}</FormHelperText>
          </FormControl>
        </div>

        {/* Importance */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Importance</CustomInputLabel>
          <FormControl fullWidth variant="outlined" error={!!errors.importance}>
            <Controller
              name="importance"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field} displayEmpty>
                  <MenuItem value="" disabled>
                    Select importance
                  </MenuItem>
                  {importanceLevels.map((level) => (
                    <MenuItem key={level} value={level}>
                      {level}
                    </MenuItem>
                  ))}
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.importance?.message}</FormHelperText>
          </FormControl>
        </div>

        {/* Body */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Body</CustomInputLabel>
          <Controller
            name="body"
            control={control}
            render={({ field }) => (
              <>
                <CustomRichTextEditor
                  placeholder="Write the notice here..."
                  value={field.value}
                  onChange={field.onChange}
                  enableMenuBar={true}
                  rows={10}
                />
                {errors.body && (
                  <FormHelperText error>{errors.body.message}</FormHelperText>
                )}
              </>
            )}
          />
        </div>

        {/* Channels */}
        <div className={`${formStyles.inputField} col-span-2 flex gap-6`}>
          <Controller
            name="sendEmail"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={<Checkbox {...field} checked={field.value} />}
                label="Email"
              />
            )}
          />
          <Controller
            name="sendWhatsapp"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={<Checkbox {...field} checked={field.value} />}
                label="WhatsApp"
              />
            )}
          />
        </div>

        {/* Submit Button */}
        <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
          <Button type="submit" variant="contained" color="primary">
            Send Notice
          </Button>
        </div>
      </form>
    </Container>
  );
}
