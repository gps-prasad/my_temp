import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Box, Typography } from '@mui/material';
// Assuming CustomTable is a component that takes tableConfig and tableData
// Please ensure the path to CustomTable is correct relative to this file.
import CustomTable from '../customTable';

// Configuration for the Attendance table
const tableConfig = {
  "tableName": "attendance",
  "tableId": "attendance_table",
  "description": "A table displaying student or employee attendance records.",
  "lastUpdated": "2025-07-13T11:09:00Z", // Current timestamp
  "permissions": "viewer", // Example permission level
  "columns": [
    { field: 'id', headerName: 'Record ID', type: 'number' as GridColDef['type'], width: 100 },
    { field: 'studentName', headerName: 'Student/Employee Name', type: 'string' as GridColDef['type'], width: 250 },
    { field: 'date', headerName: 'Date', type: 'date' as GridColDef['type'], width: 150 },
    { field: 'status', headerName: 'Status', type: 'string' as GridColDef['type'], width: 120 }, // e.g., Present, Absent, Late, Excused
    { field: 'course', headerName: 'Course/Department', type: 'string' as GridColDef['type'], width: 200 },
    { field: 'instructor', headerName: 'Instructor/Manager', type: 'string' as GridColDef['type'], width: 200 },
  ]
};

// Sample data for attendance records
const rows = [
  { id: 1, studentName: 'Alice Johnson', date: '2025-07-10', status: 'Present', course: 'Mathematics', instructor: 'Mr. Smith' },
  { id: 2, studentName: 'Bob Williams', date: '2025-07-10', status: 'Absent', course: 'Physics', instructor: 'Ms. Davis' },
  { id: 3, studentName: 'Charlie Brown', date: '2025-07-10', status: 'Late', course: 'Chemistry', instructor: 'Dr. Lee' },
  { id: 4, studentName: 'Diana Prince', date: '2025-07-11', status: 'Present', course: 'Mathematics', instructor: 'Mr. Smith' },
  { id: 5, studentName: 'Eve Adams', date: '2025-07-11', status: 'Excused', course: 'Physics', instructor: 'Ms. Davis' },
  { id: 6, studentName: 'Frank White', date: '2025-07-11', status: 'Present', course: 'Chemistry', instructor: 'Dr. Lee' },
];

/**
 * AttendanceTable component displays a table of attendance records.
 * It uses a predefined table configuration and sample data,
 * and renders them using the CustomTable component.
 */
export default function AttendanceTable() {
  return (
      <CustomTable tableConfig={tableConfig} tableData={rows} />
  );
}
