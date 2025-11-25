import React from "react";
import { 
  Box, 
  Typography, 
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
} from "@mui/material";
import {
   Subjects,
  Section,
  TimetableEntry,
  ShortDay,
  ActiveSection,
  ExamMark,
} from "@/app/types/studentTimeTable";

// import styles from "./SubjectDetailsPanel.module.css";
import styles from './combinedtimetable.module.css'

interface SubjectInfoProps {}

const SubjectDetailsPanel: React.FC<SubjectInfoProps> = ({}) => {
  // Placeholder marks list for Exam Day
  const examMarks: ExamMark[] = [
    { subject: "Math", score: 85, total: 100 },
    { subject: "Physics", score: 78, total: 100 },
    { subject: "Biology", score: 92, total: 100 },
    { subject: "Chemistry", score: 80, total: 100 },
  ];

  return (
    <Box
      className={`${styles.scrollbarHide} ${styles.container}`}
      minWidth={300}
      width={'100%'}
      pl={0}
      sx={{
        overflowY: "auto",
        maxHeight: "calc(100vh - 150px)",
        position: "relative",
        padding: 2,
        backgroundColor: "white",
        transition: "background-color 0.3s ease",
      }}
    >
      <Typography
        variant="h6"
        className={styles.title}
        sx={{
          fontWeight: "bold",
          marginBottom: "16px",
        }}
      > Select a subject
      </Typography>
      <>
        <Box mb={2}>
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: "bold" }}>
            Teacher
          </Typography>
          <Typography variant="body1" gutterBottom>
            Daniel
          </Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: "bold" }}>
            Chapter
          </Typography>
          <Typography variant="body1" gutterBottom>
            Real Numbers
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Paper 
          elevation={0} 
          sx={{
            mb: 3, 
            backgroundColor: "transparent",
            transition: "background-color 0.3s ease"
          }}
        >
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: "bold" }}>
            Homework
          </Typography>
          <Typography variant="body1" gutterBottom>
            {"Please complete section A.1 and A.2 and submit the note book"}
          </Typography>
          
          <Box display="flex" justifyContent="space-between" mt={2}>
            <Box>
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: "bold" }}>
                Due date
              </Typography>
              <Typography variant="body2">
                12/05/2025
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: "bold" }}>
                Status
              </Typography>
              <Typography variant="body2">
                Pending
              </Typography>
            </Box>
          </Box>
        </Paper>

        <Divider sx={{ my: 2 }} />

        <Paper 
          elevation={0} 
          sx={{
            backgroundColor: "transparent",
            transition: "background-color 0.3s ease"
          }}
        >
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: "bold" }}>
            Classwork
          </Typography>
          <Typography variant="body1">
            {"Completed section A and revised previous year formulas on Real numbers"}
          </Typography>
        </Paper>
      </>
    </Box>
  );
};

export default SubjectDetailsPanel;