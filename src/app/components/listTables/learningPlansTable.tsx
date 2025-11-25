import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Box, Typography } from '@mui/material';
// Assuming CustomTable is a component that takes tableConfig and tableData
// Please ensure the path to CustomTable is correct relative to this file.
import CustomTable from '../customTable';

// Configuration for the Learning Plans table
const tableConfig = {
  "tableName": "learningPlans",
  "tableId": "learning_plans_table",
  "description": "A table displaying learning plans for students or employees.",
  "lastUpdated": "2025-07-13T11:08:00Z", // Current timestamp
  "permissions": "admin", // Example permission level
  "columns": [
    { field: 'id', headerName: 'Plan ID', type: 'number' as GridColDef['type'], width: 100 },
    { field: 'planName', headerName: 'Plan Name', type: 'string' as GridColDef['type'], width: 250 },
    { field: 'startDate', headerName: 'Start Date', type: 'date' as GridColDef['type'], width: 150 },
    { field: 'endDate', headerName: 'End Date', type: 'date' as GridColDef['type'], width: 150 },
    { field: 'status', headerName: 'Status', type: 'string' as GridColDef['type'], width: 120 },
    { field: 'assignedTo', headerName: 'Assigned To', type: 'string' as GridColDef['type'], width: 200 },
    { field: 'progress', headerName: 'Progress (%)', type: 'number' as GridColDef['type'], width: 120 },
  ]
};

// Sample data for learning plans
const rows = [
  { id: 1, planName: 'Frontend Development Basics', startDate: '2025-07-01', endDate: '2025-08-31', status: 'In Progress', assignedTo: 'Alice Johnson', progress: 60 },
  { id: 2, planName: 'Backend API Design', startDate: '2025-06-15', endDate: '2025-07-30', status: 'Completed', assignedTo: 'Bob Williams', progress: 100 },
  { id: 3, planName: 'Data Science Fundamentals', startDate: '2025-07-10', endDate: '2025-09-10', status: 'Not Started', assignedTo: 'Charlie Brown', progress: 0 },
  { id: 4, planName: 'Cloud Computing Essentials', startDate: '2025-07-05', endDate: '2025-08-05', status: 'In Progress', assignedTo: 'Diana Prince', progress: 30 },
  { id: 5, planName: 'Project Management Agile', startDate: '2025-07-20', endDate: '2025-08-20', status: 'Not Started', assignedTo: 'Eve Adams', progress: 0 },
];

/**
 * LearningPlansTable component displays a table of learning plans.
 * It uses a predefined table configuration and sample data,
 * and renders them using the CustomTable component.
 */
export default function LearningPlansTable() {
  return (
      <CustomTable tableConfig={tableConfig} tableData={rows} />
  );
}
