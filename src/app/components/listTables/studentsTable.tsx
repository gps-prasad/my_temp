import { DataGrid, GridColDef, GridColType } from '@mui/x-data-grid';
import { Box, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import CustomTable from '../customTable';

const tableConfig = {
  "tableName": "students",
  "tableId": "students_table",
  "description": "Students table",
  "lastUpdated": "2025-04-08T12:34:56Z",
  "permissions": "admin",
  "columns": [
    { field: 'id', headerName: 'ID', type: 'number' as GridColType, width: 100 },
    { field: 'name', headerName: 'Name', type: 'string' as GridColType, width: 200 },
    { field: 'age', headerName: 'Age', type: 'number' as GridColType, width: 150 },
    { field: 'grade', headerName: 'Grade', type: 'number' as GridColType, width: 150 },
    { field: 'DOB', headerName: 'Date of Birth', type: 'date' as GridColType, width: 150 },
    { field: 'isActive', headerName: 'Is Active', type: 'boolean' as GridColType, width: 150 },
  ]
}


const rows = [
  { id: 1, name: 'John Doe', age: 21, grade: 'A', DOB: '2004-01-01',isActive:true },
  { id: 2, name: 'Jane Smith', age: 22, grade: 'B', DOB: '2003-02-15',isActive:false },
  { id: 3, name: 'Michael Johnson', age: 23, grade: 'A', DOB: '2002-03-20',isActive:true },
  { id: 4, name: 'Emily Davis', age: 20, grade: 'C', DOB: '2005-04-10',isActive:true },
  { id: 5, name: 'David Lee', age: 24, grade: 'B', DOB: '2001-05-25',isActive:true },
];

export default function StudentsTable() {
   const router = useRouter();
  return (
    <>
      <CustomTable tableConfig={tableConfig} tableData={rows}/>
    </>
  );
}
