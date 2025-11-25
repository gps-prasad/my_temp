'use client'
import CustomTable from '../customTable';

const announcementTableConfig = {
  tableName: "announcements",
  tableId: "announcements_table",
  description: "School announcements for students",
  lastUpdated: "2025-05-10T09:00:00Z",
  permissions: "admin",
  columns: [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'title', headerName: 'Title', width: 250 },
    { field: 'date', headerName: 'Date', width: 150 },
    { field: 'author', headerName: 'Posted By', width: 200 },
    { field: 'audience', headerName: 'Audience', width: 150 },
  ]
};

const announcementRows = [
  {
    id: 1,
    title: 'Semester Exams Schedule Released',
    date: '2025-05-01',
    author: 'Principal Office',
    audience: 'All Students'
  },
  {
    id: 2,
    title: 'School Closed for Holiday on May 15',
    date: '2025-05-05',
    author: 'Admin Department',
    audience: 'All Students'
  },
  {
    id: 3,
    title: 'Science Fair Participation Deadline',
    date: '2025-04-28',
    author: 'Science Department',
    audience: 'Grades 6-12'
  },
  {
    id: 4,
    title: 'New Library Books Available',
    date: '2025-04-20',
    author: 'Library Staff',
    audience: 'All Students'
  },
  {
    id: 5,
    title: 'Parent-Teacher Meeting Schedule',
    date: '2025-04-15',
    author: 'Academic Coordinator',
    audience: 'Parents'
  },
];

export default function AnnouncementsTable() {
  return (
    <>
      <CustomTable tableConfig={announcementTableConfig} tableData={announcementRows}/>
    </>
  );
}
