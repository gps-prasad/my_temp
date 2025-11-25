import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Box, Typography } from '@mui/material';
import CustomTable from '../customTable';

const tableConfig = {
  "tableName": "calendarEvents",
  "tableId": "calendar_events_table",
  "description": "A table displaying upcoming calendar events.",
  "lastUpdated": "2025-07-13T11:05:00Z",
  "permissions":"admin",
  "columns": [
    { field: 'id', headerName: 'Event ID', type: 'number' as GridColDef['type'], width: 100 },
    { field: 'title', headerName: 'Event Title', type: 'string' as GridColDef['type'], width: 250 },
    { field: 'date', headerName: 'Date', type: 'date' as GridColDef['type'], width: 150 },
    { field: 'startTime', headerName: 'Start Time', type: 'string' as GridColDef['type'], width: 120 },
    { field: 'endTime', headerName: 'End Time', type: 'string' as GridColDef['type'], width: 120 },
    { field: 'location', headerName: 'Location', type: 'string' as GridColDef['type'], width: 200 },
    { field: 'allDay', headerName: 'All Day', type: 'boolean' as GridColDef['type'], width: 100 },
  ]
};

const rows = [
  { id: 1, title: 'Team Sync Meeting', date: '2025-07-15', startTime: '10:00 AM', endTime: '11:00 AM', location: 'Conference Room A', allDay: false },
  { id: 2, title: 'Project Alpha Deadline', date: '2025-07-16', startTime: '', endTime: '', location: 'Online Submission', allDay: true },
  { id: 3, title: 'Client Demo - New Feature', date: '2025-07-17', startTime: '02:00 PM', endTime: '03:30 PM', location: 'Client Office - Main Hall', allDay: false },
  { id: 4, title: 'Annual Company Training', date: '2025-07-18', startTime: '09:00 AM', endTime: '05:00 PM', location: 'Virtual via Zoom', allDay: true },
  { id: 5, title: 'Lunch with Marketing Team', date: '2025-07-19', startTime: '12:30 PM', endTime: '01:30 PM', location: 'Cafe Bistro', allDay: false },
  { id: 6, title: 'Product Brainstorm Session', date: '2025-07-22', startTime: '03:00 PM', endTime: '04:30 PM', location: 'Innovation Lab', allDay: false },
  { id: 7, title: 'Holiday - National Day', date: '2025-07-25', startTime: '', endTime: '', location: 'N/A', allDay: true },
];

export default function CalendarEventsTable() {
  return (
    <>
      <CustomTable tableConfig={tableConfig} tableData={rows} />
    </>
  );
}