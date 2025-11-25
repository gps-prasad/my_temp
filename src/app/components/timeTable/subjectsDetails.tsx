'use client'
import React, { useState } from "react";
import {
  Box,
  Typography,
  FormControl,
  MenuItem,
  useTheme,
  Button,
} from "@mui/material";
// Import SelectChangeEvent for typing the event
import { SelectChangeEvent } from "@mui/material/Select";

import CustomSelect from "../forms/customSelect";
import CustomInputLabel from "../forms/customInputLabel";
import { useTimeTableDesignerContext } from "@/app/lib/contextProviders/timeTableDesigner";
import SubjectInfoCard from "./subjectInfoCard";

import styles from './timetablecode.module.css'; // Import the CSS Module

interface SubjectsDetailsProps {
  subjectFilter: string;
  setSubjectFilter: React.Dispatch<React.SetStateAction<string>>;
}

const SubjectsDetails: React.FC<SubjectsDetailsProps> = ({
  subjectFilter,
  setSubjectFilter,
}) => {
  const theme = useTheme();
  // Destructure teachersAvailability from the context hook
  const { teachersAvailability, setOpenEventModal } = useTimeTableDesignerContext();

  return (
    <Box
      className={`${styles.subMainContainer} ${styles.subScrollbarHide}`}
    >
      <Typography className={styles.subTitle} variant="h6">
        Subjects
      </Typography>
      <div className={`${styles.subContentArea} ${styles.subScrollbarHide}`}>
        <CustomInputLabel htmlFor="subjects">Choose subject</CustomInputLabel>
        <FormControl fullWidth className={styles.subFormControl}>
          <CustomSelect
            id="subjects"
            value={subjectFilter}
            // Explicitly type the event 'e' as SelectChangeEvent
            onChange={(e:any) => {
              setSubjectFilter(e.target.value as string);
            }}
          >
            <MenuItem value="All">All subjects</MenuItem>
            {Object.entries(teachersAvailability).map(([subj, data]) => (
              <MenuItem value={subj} key={subj}>
                {subj}
              </MenuItem>
            ))}
          </CustomSelect>
        </FormControl>

        {(subjectFilter === "All"
          ? Object.entries(teachersAvailability)
          : Object.entries(teachersAvailability).filter(
              ([subj]) => subj === subjectFilter
            )
        ).map(([subj, data]) => (
          <SubjectInfoCard key={subj} subj={subj} data={data}/>
        ))}
      </div>
    </Box>
  );
};

export default SubjectsDetails;