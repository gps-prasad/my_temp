import React from 'react'
import UserTimetable from './_components/userTimetable'
import { TimeTableProvider } from './_components/_context'

export default function TimeTable() {
  return (
    <TimeTableProvider>
      <UserTimetable/>
    </TimeTableProvider>
  )
}
