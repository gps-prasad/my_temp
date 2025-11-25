'use client'
import {useDraggable} from '@dnd-kit/core';
import { Box, Button, useTheme } from '@mui/material';
import React from 'react';
import { LONG_WEEKDAYS } from './_constants';
import styles from './timetablecode.module.css'; // Import the CSS module


export default function DraggableTimeSlot({subj,selectedDay,selectedLecturer,slot}:{subj:string,selectedDay:number,selectedLecturer:any,slot:string}) {
  const theme = useTheme() // Keep useTheme if you use theme in other ways in the component, otherwise it can be removed.
  const {attributes, listeners, setNodeRef } = useDraggable({
    id:`timeslot-${subj}-${selectedLecturer.teacher_id}-${selectedDay}-${slot}`, // Use teacher_id for uniqueness
    data: {
      subject:subj,
      teacher:{id:selectedLecturer.teacher_id,name:selectedLecturer.name},
      timeSlot:slot,
      day:LONG_WEEKDAYS[selectedDay]
    }
  });

  return (
    <button ref={setNodeRef} {...listeners} {...attributes} className={styles['draggable-button']}>
      <Box className={styles['draggable-time-slot']}>
        {slot}
      </Box>
    </button>
  );
}