import { Box, Chip, Tab, Tabs, Typography, useTheme } from '@mui/material';
import React from 'react'
import DraggableTimeSlot from './draggableTimeSlot'
import { LONG_WEEKDAYS, SHORT_WEEKDAYS } from './_constants';
import styles from './subjectInfoCard.module.css';

export default function SubjectInfoCard({subj,data}:{subj:string,data:any}) {
    const theme = useTheme();
    const [selectedLecturer, setSelectedLecturer] = React.useState<any>(data[0]);
    const [selectedDay,setSelectedDay] = React.useState<number>(0);
  return (
    <div className={styles.container} style={{ borderColor: theme.palette.borderColor }}>
      <Box key={subj} mb={3} className={styles.subjectBox}>
        <Typography variant="h6" className={styles.subjectTitle}>
          {subj}
        </Typography>

        <Box className={styles.teacherChipGroup}>
          {data.map((t: any) => (
            <Chip
              key={t.teacher_id}
              label={t.name}
              size="small"
              onClick={() => setSelectedLecturer(t)}
              className={`${
                selectedLecturer.teacher_id === t.teacher_id
                  ? styles.selectedChip
                  : styles.unselectedChip
              }`}
            />
          ))}
        </Box>

        <Typography variant="subtitle2" gutterBottom className={styles.availabilityLabel}>
          Availability on {SHORT_WEEKDAYS[selectedDay]}
        </Typography>

        <Box className={styles.tabsContainer}>
          <Tabs
            value={selectedDay}
            onChange={(e, newValue) => setSelectedDay(newValue)}
            variant="scrollable"
            scrollButtons="auto"
            className={styles.tabs}
          >
            {SHORT_WEEKDAYS.map((day, index) => (
              <Tab key={day} label={day} value={index} />
            ))}
          </Tabs>
        </Box>

        <div id={`availability-${subj}-${selectedDay}-${selectedLecturer.teacher_id || "general"}`}>
          <div className={styles.availabilitySlotsRow}>
            {(() => {
              const slots = selectedLecturer
                ? data.filter((t: any) => t.teacher_id === selectedLecturer.teacher_id)[0]?.availability?.[LONG_WEEKDAYS[selectedDay]] || []
                : data.availability[selectedDay] || [];

              return slots.length > 0 ? (
                slots.map((slot: string, index: number) => (
                  <DraggableTimeSlot
                    subj={subj}
                    selectedDay={selectedDay}
                    selectedLecturer={selectedLecturer}
                    slot={slot}
                    key={index}
                  />
                ))
              ) : (
                <Typography variant="caption" color="textSecondary" className={styles.notAvailableText}>
                  Not available
                </Typography>
              );
            })()}
          </div>
        </div>
      </Box>
    </div>
  )
}
