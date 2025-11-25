import React, { useEffect } from "react";
import { 
  Box,
  useTheme,
  Tabs,
  Tab,
  AppBar,
  Typography,
} from "@mui/material";
import {
  Subjects,
  Section,
  TimetableEntry,
  ShortDay,
  ActiveSection,
  ExamMark,
} from "@/app/types/studentTimeTable";
import LearningJourneyForm from "./forms";
import styles from './combinedtimetable.module.css'
import { useTimeTableContext } from "./_context";


const SubjectDetailsForms: React.FC = () => {
  const { selectedClass, scheduleData } = useTimeTableContext()
  const [value, setValue] = React.useState(0);
  const theme = useTheme()

  const handleChange = (event:any, newValue:number) => {
    setValue(newValue)
  };

  return (
    <Box
      className={styles.scrollbarHide}
      minWidth={300}
      width={'100%'}
      sx={{
        overflowY: "auto",
        maxHeight: "100%",
        position: "relative",
        backgroundColor: "white",
        transition: "background-color 0.3s ease",
      }}
    >
        <Typography sx={{position:'sticky', padding:'4px 8px',top:'0',backgroundColor:'#f5f5f5',borderBottom:`1px solid ${theme.palette.borderColor}`,zIndex:10}} variant="h6">
          Learning journey
        </Typography>
      
        <LearningJourneyForm classData={selectedClass} scheduleData={scheduleData}/>
    </Box>
  );
};

export default SubjectDetailsForms;