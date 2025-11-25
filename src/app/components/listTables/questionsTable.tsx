import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Box, Typography } from '@mui/material';
// Assuming CustomTable is a component that takes tableConfig and tableData
// Please ensure the path to CustomTable is correct relative to this file.
import CustomTable from '../customTable';

// Configuration for the Questions table
const tableConfig = {
  "tableName": "questions",
  "tableId": "questions_table",
  "description": "A table displaying a list of questions.",
  "lastUpdated": "2025-07-13T11:11:00Z", // Current timestamp
  "permissions": "editor", // Example permission level
  "columns": [
    { field: 'id', headerName: 'Question ID', type: 'number' as GridColDef['type'], width: 120 },
    { field: 'questionText', headerName: 'Question', type: 'string' as GridColDef['type'], width: 400 },
    { field: 'category', headerName: 'Category', type: 'string' as GridColDef['type'], width: 150 },
    { field: 'difficulty', headerName: 'Difficulty', type: 'string' as GridColDef['type'], width: 120 }, // e.g., Easy, Medium, Hard
    { field: 'type', headerName: 'Type', type: 'string' as GridColDef['type'], width: 150 }, // e.g., Multiple Choice, True/False, Short Answer
    { field: 'createdBy', headerName: 'Created By', type: 'string' as GridColDef['type'], width: 180 },
  ]
};

// Sample data for questions
const rows = [
  { id: 1, questionText: 'What is the capital of France?', category: 'Geography', difficulty: 'Easy', type: 'Multiple Choice', createdBy: 'Admin User' },
  { id: 2, questionText: 'Explain the concept of recursion in programming.', category: 'Computer Science', difficulty: 'Medium', type: 'Short Answer', createdBy: 'John Doe' },
  { id: 3, questionText: 'Is the statement "The sky is green" true or false?', category: 'General Knowledge', difficulty: 'Easy', type: 'True/False', createdBy: 'Jane Smith' },
  { id: 4, questionText: 'What is the chemical symbol for water?', category: 'Science', difficulty: 'Easy', type: 'Multiple Choice', createdBy: 'Admin User' },
  { id: 5, questionText: 'Describe the main events of World War II.', category: 'History', difficulty: 'Hard', type: 'Essay', createdBy: 'Michael Johnson' },
  { id: 6, questionText: 'Which planet is known as the Red Planet?', category: 'Astronomy', difficulty: 'Medium', type: 'Multiple Choice', createdBy: 'Jane Smith' },
];

/**
 * QuestionsTable component displays a table of questions.
 * It uses a predefined table configuration and sample data,
 * and renders them using the CustomTable component.
 */
export default function QuestionsTable() {
  return (
      <CustomTable tableConfig={tableConfig} tableData={rows} />
  );
}
