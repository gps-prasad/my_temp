import { DataGrid, GridColType } from '@mui/x-data-grid';
import { Box, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import CustomTable from '../customTable';

const tableConfig = {
  "tableName": "subjects",
  "tableId": "subjects_table",
  "description": "Subjects table",
  "lastUpdated": "2025-04-08T12:34:56Z",
  "permissions": "admin",
  "columns": [
    { field: 'id', headerName: 'Subject ID', width: 150, type:'string'  as GridColType},
    { field: 'subjectName', headerName: 'Subject Name', width: 250, type:'string'  as GridColType},
    { field: 'department', headerName: 'Department', width: 200, type:'string'  as GridColType},
  ]
}

const rows = [
  { id: 1, subjectName: 'Mathematics', department: 'Science' },
  { id: 2, subjectName: 'English Literature', department: 'Arts' },
  { id: 3, subjectName: 'Physics', department: 'Science' },
  { id: 4, subjectName: 'Chemistry', department: 'Science' },
  { id: 5, subjectName: 'History', department: 'Humanities' },
];

export default function SubjectsTable() {
   const router = useRouter();
  return (
    <>
      <CustomTable tableConfig={tableConfig} tableData={rows}/>
    </>
  );
}
