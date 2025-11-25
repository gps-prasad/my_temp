import CustomTable from '../customTable';


const tableConfig = {
  "tableName": "timeTable",
  "tableId": "timeTable_table",
  "description": "List of available time table sets in the school",
  "lastUpdated": "2025-04-08T12:34:56Z",
  "permissions": "admin",
  "columns": [
    { field: 'id', headerName: 'Time Table ID', width: 150 },
    { field: 'name', headerName: 'Time Table Name', width: 250 },
    { field: 'description', headerName: 'Description', width: 350 },
    { field: 'sectionId', headerName: 'Section ID', width: 150 },
    { field: 'term', headerName: 'Term', width: 100 },
    { field: 'academicYear', headerName: 'Academic Year', width: 150 },
    { field: 'createdBy', headerName: 'Created By', width: 200 },
    { field: 'createdAt', headerName: 'Created At', width: 200 }
  ]
};

const rows = [
  {
    id: 1,
    name: 'Grade 6A - Term 1 Timetable',
    description: 'Regular weekly schedule for Grade 6 Section A, Term 1',
    sectionId: 1,
    term: 'Term 1',
    academicYear: '2024-2025',
    createdBy: 'Admin',
    createdAt: '2024-08-15T10:00:00Z'
  },
  {
    id: 2,
    name: 'Grade 6A - Exam Week Timetable',
    description: 'Special exam week schedule for Grade 6 Section A',
    sectionId: 1,
    term: 'Term 1',
    academicYear: '2024-2025',
    createdBy: 'Exam Coordinator',
    createdAt: '2024-10-01T09:00:00Z'
  },
  {
    id: 3,
    name: 'Grade 7B - Term 1 Timetable',
    description: 'Standard teaching timetable for Grade 7 Section B',
    sectionId: 4,
    term: 'Term 1',
    academicYear: '2024-2025',
    createdBy: 'Ms. Davis',
    createdAt: '2024-08-20T11:30:00Z'
  },
  {
    id: 4,
    name: 'Grade 8A - Term 2 Timetable',
    description: 'Updated term 2 schedule for Grade 8 Section A',
    sectionId: 5,
    term: 'Term 2',
    academicYear: '2024-2025',
    createdBy: 'Academic Admin',
    createdAt: '2025-01-05T08:45:00Z'
  }
];


export default function TimeTableTable() {
  return (
    <>
      <CustomTable tableConfig={tableConfig} tableData={rows}/>
    </>
  );
}
