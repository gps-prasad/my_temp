import { DataGrid, GridColDef } from '@mui/x-data-grid';
// Assuming CustomTable is a component that takes tableConfig and tableData
// Please ensure the path to CustomTable is correct relative to this file.
import CustomTable from '../customTable';

// Configuration for the Exams table
const tableConfig = {
  "tableName": "exams",
  "tableId": "exams_table",
  "description": "A table displaying a list of upcoming and past exams.",
  "lastUpdated": "2025-07-13T11:15:00Z", // Current timestamp
  "permissions": "viewer", // Example permission level
  "columns": [
    { field: 'id', headerName: 'Exam ID', type: 'number' as GridColDef['type'], width: 100 },
    { field: 'examName', headerName: 'Exam Name', type: 'string' as GridColDef['type'], width: 250 },
    { field: 'course', headerName: 'Course', type: 'string' as GridColDef['type'], width: 150 },
    { field: 'examDate', headerName: 'Date', type: 'date' as GridColDef['type'], width: 150 },
    { field: 'startTime', headerName: 'Start Time', type: 'string' as GridColDef['type'], width: 120 },
    { field: 'endTime', headerName: 'End Time', type: 'string' as GridColDef['type'], width: 120 },
    { field: 'room', headerName: 'Room', type: 'string' as GridColDef['type'], width: 100 },
    { field: 'proctor', headerName: 'Proctor', type: 'string' as GridColDef['type'], width: 180 },
  ]
};

// Sample data for exams
const rows = [
  { id: 1, examName: 'Midterm - Calculus I', course: 'Mathematics', examDate: '2025-10-20', startTime: '09:00 AM', endTime: '11:00 AM', room: 'LH-101', proctor: 'Dr. Evans' },
  { id: 2, examName: 'Final - Data Structures', course: 'Computer Science', examDate: '2025-12-10', startTime: '01:00 PM', endTime: '04:00 PM', room: 'CS-205', proctor: 'Prof. Lee' },
  { id: 3, examName: 'Quiz 2 - Organic Chemistry', course: 'Chemistry', examDate: '2025-09-25', startTime: '10:00 AM', endTime: '11:00 AM', room: 'Chem-Lab A', proctor: 'Ms. Green' },
  { id: 4, examName: 'Resit - Microeconomics', course: 'Economics', examDate: '2025-11-05', startTime: '02:00 PM', endTime: '03:30 PM', room: 'Auditorium', proctor: 'Dr. White' },
  { id: 5, examName: 'Placement Test - English', course: 'English', examDate: '2025-08-15', startTime: '09:30 AM', endTime: '11:30 AM', room: 'Online', proctor: 'N/A' },
];

/**
 * ExamsTable component displays a table of exam schedules.
 * It uses a predefined table configuration and sample data,
 * and renders them using the CustomTable component.
 */
export default function ExamsTable() {
  return (
      <CustomTable tableConfig={tableConfig} tableData={rows} />
  );
}
