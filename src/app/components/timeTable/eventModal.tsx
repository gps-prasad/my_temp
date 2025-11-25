import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  MenuItem,
  Checkbox,
  FormControl,
  FormHelperText,
  FormControlLabel,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CustomSelect from '../forms/customSelect';
import CustomTextField from '../forms/customTextField';
import CustomInputLabel from '../forms/customInputLabel';
import CustomRichTextEditor from '../richTextEditor/editor';
import AsyncAutocompleteMultiSelect from '../ui/typeHeadMultiSelect';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import CustomDateField from '../forms/customDateField';

import styles from './timetablecode.module.css'; // Import the CSS module
import { useTimeTableDesignerContext } from '@/app/lib/contextProviders/timeTableDesigner';
import WatchList from '../ui/watchList';
import { format } from 'date-fns';
import { formatDate } from '@/app/utils/dateUtils';

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const dayLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const schoolSubjects = [
  { key: "mathematics", label: "Mathematics" },
  { key: "english", label: "English" },
  { key: "science", label: "Science" },
  { key: "biology", label: "Biology" },
  { key: "chemistry", label: "Chemistry" },
  { key: "physics", label: "Physics" },
  { key: "history", label: "History" },
  { key: "geography", label: "Geography" },
  { key: "civics", label: "Civics" },
  { key: "economics", label: "Economics" },
  { key: "political_science", label: "Political Science" },
  { key: "environmental_science", label: "Environmental Science" },
  { key: "computer_science", label: "Computer Science" },
  { key: "information_technology", label: "Information Technology" },
  { key: "physical_education", label: "Physical Education" },
  { key: "art", label: "Art" },
  { key: "music", label: "Music" },
  { key: "drama", label: "Drama" },
  { key: "health_education", label: "Health Education" },
  { key: "social_studies", label: "Social Studies" },
  { key: "spanish", label: "Foreign Language - Spanish" },
  { key: "french", label: "Foreign Language - French" },
  { key: "german", label: "Foreign Language - German" },
  { key: "mandarin", label: "Foreign Language - Mandarin" },
  { key: "business_studies", label: "Business Studies" },
  { key: "accounting", label: "Accounting" },
  { key: "psychology", label: "Psychology" },
  { key: "philosophy", label: "Philosophy" },
  { key: "religious_studies", label: "Religious Studies" },
  { key: "design_technology", label: "Design and Technology" },
  { key: "home_economics", label: "Home Economics" },
  { key: "engineering", label: "Engineering" },
  { key: "media_studies", label: "Media Studies" },
  { key: "sociology", label: "Sociology" },
  { key: "robotics", label: "Robotics" },
  { key: "astronomy", label: "Astronomy" },
  { key: "ethics", label: "Ethics" },
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const fetchSubjectsAndYears = async () => {
  await sleep(500);
  return schoolSubjects;
};

type EventFormData = {
  subject: string;
  teacher: string;
  startPeriod: string[];
  allDay: boolean;
  startTime: string | undefined;
  endTime: string | undefined;
  recurrence: string;
  body: string;
};

const schema = yup.object().shape({
  subject: yup.string().required('Subject is required').min(3, 'Subject must be at least 3 characters'),
  teacher: yup.string().required('Teacher is required'),
  startPeriod: yup.string().required('Start Period is required'),
  allDay: yup.boolean().required('All Day selection is required'),
  startTime: yup.string().when('allDay', {
    is: false,
    then: (schema) => schema.required('Start Time is required for non-all-day events'),
    otherwise: (schema) => schema.notRequired(),
  }),
  endTime: yup.string().when('allDay', {
    is: false,
    then: (schema) => schema.required('End Time is required for non-all-day events'),
    otherwise: (schema) => schema.notRequired(),
  }),
  recurrence: yup.string().required('Recurrence is required'),
  body: yup.string().max(500, 'Body cannot exceed 500 characters'),
});

export default function EventModal() {
  const methods = useForm({
    resolver: yupResolver(schema as any),
    defaultValues: {
      subject: '',
      teacher: '',
      startPeriod: [],
      allDay: false,
      startTime: undefined,
      endTime: undefined,
      recurrence: 'None',
      body: '',
    },
  });
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = methods;
  const [isReccuranceModalOpen, setIsReccuranceModalOpen] = useState(false);

  const allDay = watch('allDay');

  const groupOptions = ['Personal', 'Work', 'Family', 'Friends', 'Study'];

  const onSubmit = (data:any) => {
    console.log('Form Data Submitted:', data);
    // Here you would typically send the data to an API or update your application state
    alert('Event data submitted! Check console for details.');
  };
  const {openEventModal, setOpenEventModal} = useTimeTableDesignerContext()
  const [startDate, setStartDate] = useState('2025-06-08');
  const [repeatInterval, setRepeatInterval] = useState(1);
  const [selectedDays, setSelectedDays] = useState<Record<string,boolean>>({"Monday": true, "Tuesday": false, "Wednesday": false, "Thursday": false, "Friday": false,"Saturday":false,"Sunday":false});
  const [endDate, setEndDate] = useState('2025-11-30');

  const handleSaveReccurance = () => {
    console.log(JSON.stringify({startDate,endDate,repeatInterval,selectedDays}));
    setIsReccuranceModalOpen(false); // Close modal after saving
  }

  const handleSave = () => {
    // Replaced window.alert with console.log as alerts are not supported in this environment
    console.log(JSON.stringify({startDate,endDate,repeatInterval,selectedDays}));
    setOpenEventModal(false); // Close modal after saving
  }

  return (
    <Dialog open={openEventModal} maxWidth="lg" fullWidth className={styles['event-dialog']}>
      <DialogTitle className={styles['event-dialog-title']}>
        Event details
        <IconButton onClick={() => setOpenEventModal(false)} className={styles['event-dialog-close-button']} disableRipple>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent className={styles['event-dialog-content']}>
        <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className='space-y-2'>
        {/* Name */}
        <div className={`${styles.event_input_fieldItem}`}>
          <CustomInputLabel htmlFor="subject" className={styles.event_input_field_label}>Subject</CustomInputLabel>
          <Controller
            name="subject"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                id="subject"
                fullWidth
                error={!!errors.subject}
                helperText={errors.subject?.message}
              />
            )}
          />
        </div>

        {/* Groups */}
        <div className={`${styles.event_input_fieldItem}`}>
          <CustomInputLabel htmlFor="teacher" className={styles.event_input_field_label}>Teacher</CustomInputLabel>
          <FormControl fullWidth error={!!errors.teacher} className='flex-1'>
            <Controller
              name="teacher"
              control={control}
              render={({ field }) => (
                <AsyncAutocompleteMultiSelect name="teacher" fetchOptions={fetchSubjectsAndYears} label="Groups"/>
              )}
            />
            <FormHelperText>{errors.teacher?.message}</FormHelperText>
          </FormControl>
        </div>

        {/* Start Date */}
        <div className={`${styles.event_input_fieldItem}`} style={{alignItems: 'start'}}>
          {/* <CustomInputLabel htmlFor="startDate" className={styles.event_input_field_label}>Date</CustomInputLabel>
          <Controller
            name="startDate"
            control={control}
            render={({ field }) => (
              <CustomDateField
              className='flex-1'
                {...field}
                id="startDate"
                type="date"
                error={!!errors.startDate}
                helperText={errors.startDate?.message}
              />
            )}
          /> */}
          

        {/* Start Period */}
        {!allDay && (
        <div className={`${styles.event_input_fieldItem}`}>
          <CustomInputLabel htmlFor="startPeriod" className={`${styles.event_input_field_label}`} style={{paddingTop: '10px',alignSelf:'start'}}>Periods</CustomInputLabel>
          <Controller
            name="startPeriod"
            control={control}
            render={({ field }) => (
              <WatchList {...field} onChange={field.onChange} value={field.value}/>
            )}
          />
          {errors.startPeriod && <FormHelperText error={!!errors.startPeriod}>{errors.startPeriod?.message}</FormHelperText>}
        </div>
        )}

<div className='flex-1 flex justify-between gap-[1rem]'>

                {/* Recurrence */}
                <div className={`${styles.event_input_fieldItem} ${styles.time_input_field} flex-1`}>
          <CustomInputLabel htmlFor="recurrence" className={`${styles.event_input_field_label} ${styles.time_input_field}`}>Recurrence</CustomInputLabel>
          <FormControl fullWidth error={!!errors.recurrence} className='flex-1'>
            <Controller
              name="recurrence"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field} id="recurrence" 
                  onClick={() => {
                    if(watch('recurrence') === 'Custom'){
                      setIsReccuranceModalOpen(true);
                    }
                  }}>
                    <MenuItem key="None" value="None">
                      Does not repeat
                    </MenuItem>
                    <MenuItem key="Custom" value="Custom">
                      Custom
                    </MenuItem>
                </CustomSelect>
              )}
            />
            {errors.recurrence && <FormHelperText error={!!errors.recurrence}>{errors.recurrence?.message}</FormHelperText>}
          </FormControl>
          {watch('recurrence') === 'Custom'? <div className={styles['event-summary-text']}>
          <span className={styles['event-summary-span']}>Occurs every <strong>{Object.keys(selectedDays).filter(day => selectedDays[day]).join(', ')}</strong> until{' '} {"30-11-2025"}</span>
        </div>:<div className={styles['event-summary-text']} style={{flex:1}}></div>}
        </div>
        </div>
        </div>

        {/* Body */}
        <div className={`${styles.event_input_fieldItem} col-span-4`}>
          <CustomInputLabel htmlFor="eventBody" className={`${styles.event_input_field_label} ${styles.body}`}>Body</CustomInputLabel>
          <Controller
            name="body"
            control={control}
            render={({ field }) => (
              <CustomRichTextEditor
                {...field}
                placeholder=''
                rows={12}
              />
            )}
          />
        </div>

      </form>
      </FormProvider>
      <Dialog open={isReccuranceModalOpen} maxWidth="xs" fullWidth className={styles['event-dialog']}>
      <DialogTitle className={styles['event-dialog-title']}>
        Recurrence
        <IconButton onClick={() => setIsReccuranceModalOpen(false)} className={styles['event-dialog-close-button']} disableRipple>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent className={styles['event-dialog-content']}>
        <div>
          <CustomInputLabel>Start</CustomInputLabel>
          <CustomTextField
            disabled
            fullWidth
            value={formatDate("2025-06-08")}
          />
        </div>
        <div>
          <CustomInputLabel>Repeat every</CustomInputLabel>
          <div className={styles['event-repeat-interval-group']}>
            <CustomTextField
              type="number"
              value={repeatInterval}
              onChange={(e: { target: { value: any; }; }) => setRepeatInterval(Number(e.target.value))}
              className={styles['event-repeat-interval-input']}
            />
            <CustomSelect className={styles['event-repeat-interval-select']} value="week">
              <MenuItem value="week">week(s)</MenuItem>
              <MenuItem value="month">month(s)</MenuItem>
            </CustomSelect>
          </div>
        </div>

        <div className={styles['event-day-checkbox-group']}>
          {dayLabels.map((label, index) => (
            <Checkbox
              key={label} // Added key for list rendering
              className={styles['event-day-checkbox']}
              checked={selectedDays[label]}
              onChange={() => setSelectedDays(prev => ({ ...prev, [label]: !prev[label] }))}
              icon={<IconButton size='small' className={`${styles['event-day-icon']} ${styles['event-day-icon-unchecked']}`}>
                      {days[index]}
                    </IconButton>}
              checkedIcon={<IconButton size='small' className={`${styles['event-day-icon']} ${styles['event-day-icon-checked']}`}>
                {days[index]}
              </IconButton>}
            />
          ))}
        </div>
        <div className={styles['event-summary-text']}>
          <span className={styles['event-summary-span']}>Occurs every <strong>{Object.keys(selectedDays).filter(day => selectedDays[day]).join(', ')}</strong> until{' '} {"30-11-2025"}</span>
        </div>
        <div>
          <CustomInputLabel>End</CustomInputLabel>
          <CustomTextField
            disabled
            fullWidth
            value={formatDate("2025-11-30")}
          />
        </div>
      </DialogContent>

      <DialogActions>
      <Button variant="outlined" onClick={()=>setIsReccuranceModalOpen(false)}>Cancel</Button>
        <Button variant="contained" onClick={handleSaveReccurance}>Save</Button>
      </DialogActions>
    </Dialog>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={()=>setOpenEventModal(false)}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>Send</Button>
      </DialogActions>
    </Dialog>
  );
}


export function EventRecurrenceModal() {
  const {openEventModal, setOpenEventModal} = useTimeTableDesignerContext()
  const [repeatInterval, setRepeatInterval] = useState(1);
  const [selectedDays, setSelectedDays] = useState<Record<string,boolean>>({"Monday": true, "Tuesday": false, "Wednesday": false, "Thursday": false, "Friday": false,"Saturday":false,"Sunday":false});

  const handleSave = () => {
    setOpenEventModal(false);
  }

  return (
    <Dialog open={openEventModal} maxWidth="xs" fullWidth className={styles['event-dialog']}>
      <DialogTitle className={styles['event-dialog-title']}>
        Recurrence
        <IconButton onClick={() => setOpenEventModal(false)} className={styles['event-dialog-close-button']} disableRipple>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent className={styles['event-dialog-content']}>
        <div>
          <CustomInputLabel>Start</CustomInputLabel>
          <CustomTextField
            disabled
            fullWidth
            value={"08-06-2025"}
          />
        </div>

        <div>
          <CustomInputLabel>Repeat every</CustomInputLabel>
          <div className={styles['event-repeat-interval-group']}>
            <CustomTextField
              type="number"
              value={repeatInterval}
              onChange={(e: { target: { value: any; }; }) => setRepeatInterval(Number(e.target.value))}
              className={styles['event-repeat-interval-input']}
            />
            <CustomSelect className={styles['event-repeat-interval-select']} value="week">
              <MenuItem value="week">week(s)</MenuItem>
              <MenuItem value="month">month(s)</MenuItem>
            </CustomSelect>
          </div>
        </div>

        <div className={styles['event-day-checkbox-group']}>
          {dayLabels.map((label, index) => (
            <Checkbox
              key={label} // Added key for list rendering
              className={styles['event-day-checkbox']}
              checked={selectedDays[label]}
              onChange={() => setSelectedDays(prev => ({ ...prev, [label]: !prev[label] }))}
              icon={<IconButton size='small' className={`${styles['event-day-icon']} ${styles['event-day-icon-unchecked']}`}>
                      {days[index]}
                    </IconButton>}
              checkedIcon={<IconButton size='small' className={`${styles['event-day-icon']} ${styles['event-day-icon-checked']}`}>
                {days[index]}
              </IconButton>}
            />
          ))}
        </div>
        <div>
          <CustomInputLabel>En</CustomInputLabel>
          <CustomTextField
            disabled
            fullWidth
            type="date"
            value={"301-2025"}
          />
        </div>

        <div className={styles['event-summary-text']}>
          <span className={styles['event-summary-span']}>Occurs every <strong>{Object.keys(selectedDays).filter(day => selectedDays[day]).join(', ')}</strong> until{' '} {"30-11-2025"}</span>
        </div>
      </DialogContent>

      <DialogActions>
        <Button variant="contained" onClick={handleSave}>Save</Button>
        <Button variant="outlined" onClick={()=>setOpenEventModal(false)}>Discard</Button>
      </DialogActions>
    </Dialog>
  );
}
