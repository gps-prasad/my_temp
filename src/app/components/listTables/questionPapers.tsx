import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Box, Typography } from '@mui/material';
// Assuming CustomTable is a component that takes tableConfig and tableData
// Please ensure the path to CustomTable is correct relative to this file.
import CustomTable from '../customTable';

// Configuration for the Question Papers table
const tableConfig = {
  "tableName": "questionPapers",
  "tableId": "question_papers_table",
  "description": "A table displaying a list of question papers.",
  "lastUpdated": "2025-07-13T11:13:00Z", // Current timestamp
  "permissions": "admin", // Example permission level
  "columns": [
    { field: 'id', headerName: 'Paper ID', type: 'number' as GridColDef['type'], width: 100 },
    { field: 'title', headerName: 'Title', type: 'string' as GridColDef['type'], width: 300 },
    { field: 'subject', headerName: 'Subject', type: 'string' as GridColDef['type'], width: 150 },
    { field: 'examDate', headerName: 'Exam Date', type: 'date' as GridColDef['type'], width: 150 },
    { field: 'totalMarks', headerName: 'Total Marks', type: 'number' as GridColDef['type'], width: 120 },
    { field: 'duration', headerName: 'Duration (min)', type: 'number' as GridColDef['type'], width: 150 },
    { field: 'version', headerName: 'Version', type: 'string' as GridColDef['type'], width: 100 },
  ]
};

// Sample data for question papers
const rows = [
  { id: 1, title: 'Midterm Exam - Algebra I', subject: 'Mathematics', examDate: '2025-10-15', totalMarks: 100, duration: 90, version: 'A' },
  { id: 2, title: 'Final Exam - Physics II', subject: 'Physics', examDate: '2025-12-01', totalMarks: 150, duration: 120, version: 'B' },
  { id: 3, title: 'Quiz 1 - World History', subject: 'History', examDate: '2025-09-20', totalMarks: 50, duration: 45, version: 'C' },
  { id: 4, title: 'Practice Test - Chemistry Basics', subject: 'Chemistry', examDate: '2025-08-01', totalMarks: 80, duration: 60, version: 'A' },
  { id: 5, title: 'Mock Exam - Computer Science', subject: 'Computer Science', examDate: '2025-11-10', totalMarks: 200, duration: 180, version: 'D' },
];

/**
 * QuestionPapersTable component displays a table of question papers.
 * It uses a predefined table configuration and sample data,
 * and renders them using the CustomTable component.
 */
export default function QuestionPapersTable() {
  return (
      <CustomTable tableConfig={tableConfig} tableData={rows} />
  );
}