import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Button, useTheme, IconButton, Modal, darken, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from "@mui/material";
import { ScheduleData, Day } from "@/app/types/studentTimeTable";
import CloseIcon from '@mui/icons-material/Close';
import { addDays, differenceInDays, isPast, isSameDay, isWithinInterval, min } from "date-fns";
import { useTimeTableContext } from "./_context";
import { getOverlappingPeriods, getTimeInMinutes, handleTimeMarkerPOS } from "./_helpers";
import styles from './combinedtimetable.module.css';
import ConnectTooltip from "@/app/components/ui/connectTooltip";
import EventDetailsCard from "./eventDetailsCard";
import useAllDayEventLayout from "../_hooks/allDayEventsPadding";

interface TimetableGridProps {
  tableIndex: number;
  ref: (el: any) => void;
  calendarName: string;
}

const dummyEvent = {
  title: "Team Standup Meeting",
  date: "Wednesday, 16 July 2025",
  time: "2:50 PM to 3:50 PM",
  recurrence: "Occurs every weekday",
  body: `Discussion about project status, blockers, and goals. 
         Please make sure to bring your updates. 
         Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
         Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
};

const days: Day[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const data = {
  schoolStartTime: "08:00",
  schoolEndTime: "15:00",
  breaks: [
    { type: "break", "label": "Assembly", "startTime": "08:00", "endTime": "08:30" },
    { type: "break", "label": "Quick break", "startTime": "09:40", "endTime": "09:50" },
    { type: "break", "label": "Lunch break", "startTime": "12:30", "endTime": "13:00" },
  ],
  weekSchedule: [
    { "name": "Monday", "isHoliday": false },
    { "name": "Tuesday", "isHoliday": false },
    { "name": "Wednesday", "isHoliday": false },
    { "name": "Thursday", "isHoliday": false },
    { "name": "Friday", "isHoliday": false },
    { "name": "Saturday", "isHoliday": true, "holidayLabel": "Weekend" },
    { "name": "Sunday", "isHoliday": true, "holidayLabel": "Weekend" }
  ],
};

const events = [
  {
    id: "2ca32485-5090-4cfb-8e0e-dd4dc2b7b26f",
    startDate: "2025-07-14",
    endDate: "2025-07-14",
    startTime: "08:00",
    endTime: "14:00",
    type: "event",
    name: "Founder's Day",
    description: "School closed for annual Founder's Day celebration",
    fullDay: true,
  },
  {
    id: "526c9d0d-ad83-4ba3-af69-0c0791c9a5b8",
    startDate: "2025-07-14",
    endDate: "2025-07-15",
    startTime: "08:30",
    endTime: "09:40",
    type: "event",
    name: "Math Mid-Term",
    description: "Mid-term examination for Mathematics",
    fullDay: true,
  },
  {
    id: "526c9d0d-ad83-4ba3-af69-0c791c9a5b8",
    startDate: "2025-07-15",
    endDate: "2025-07-16",
    startTime: "08:00",
    endTime: "12:00",
    type: "event",
    name: "English Mid-Term",
    description: "Mid-term examination for English",
    fullDay: true,
  },
  {
    id: "526c9dd-ad83-4b3-af69-0c0791c9a5b8",
    startDate: "2025-07-14",
    endDate: "2025-07-16",
    startTime: "08:00",
    endTime: "12:00",
    type: "event",
    name: "Science Quiz",
    description: "Three-day science quiz competition",
    fullDay: true,
  },
  {
    id: "526c90d-ad83-4ba3-af69-0c07919a5b8",
    startDate: "2025-07-16",
    endDate: "2025-07-18",
    startTime: "08:00",
    endTime: "12:00",
    type: "event",
    name: "English Mid-Term",
    description: "Mid-term examination for English",
    fullDay: true,
  },
  {
    id: "c673829f-3dd9-41b4-bbcb-e7e2efda0e71",
    startDate: "2025-07-18",
    endDate: "2025-07-19",
    startTime: "09:00",
    endTime: "11:00",
    type: "event",
    name: "Art Workshop",
    description: "Art and creativity workshop for class 6-8",
    fullDay: true,
  },
  {
    id: "88fc98f3-1123-4e0f-9870-6b4c2223e4b0",
    startDate: "2025-07-20",
    endDate: "2025-07-20",
    startTime: "10:00",
    endTime: "13:00",
    type: "event",
    name: "School Picnic",
    description: "Picnic to Botanical Gardens for class 7",
    fullDay: true,
  },
  {
    id: "ba72d7d7-1d88-4656-8e23-1b3a4884f693",
    startDate: "2025-07-20",
    endDate: "2025-07-24",
    startTime: "08:00",
    endTime: "11:30",
    type: "event",
    name: "Social Studies Mid-Term",
    description: "Mid-term exam for Social Studies",
    fullDay: true,
  },
  {
    id: "c4b9e3e3-5bc9-4c6f-83cc-6545b52e36be",
    startDate: "2025-07-16",
    endDate: "2025-07-25",
    startTime: "13:00",
    endTime: "15:00",
    type: "event",
    name: "Parent-Teacher Meeting",
    description: "PTM for all classes in the auditorium",
    fullDay: true,
  },
  {
    id: "f543b33f-5566-4b1a-90c6-22e6451a3cb2",
    startDate: "2025-07-16",
    endDate: "2025-07-27",
    startTime: "08:00",
    endTime: "17:00",
    type: "event",
    name: "Sports Meet",
    description: "Annual sports competition",
    fullDay: true,
  },
];



const TimetableGrid: React.FC<TimetableGridProps> = ({
  tableIndex,
  ref,
  calendarName
}) => {
  const theme = useTheme();
  const { scheduleData, timetableLayout, setSelectedClass, selectedClass, setIsModalOpen, handleSelectClass, displayDays, selectedCalendarsCount, role, setSelectedCalendars } = useTimeTableContext()
  const { structured:orderedEvents, allDayRowHeight, allDayEventPadding } = useAllDayEventLayout(events,scheduleData.weekStartDate,scheduleData.weekEndDate)
  const [schedule, setSchedule] = useState<Record<Day,any[][]>>({
                                                              Monday: [],
                                                              Tuesday: [],
                                                              Wednesday: [],
                                                              Thursday: [],
                                                              Friday: [],
                                                              Saturday: [],
                                                              Sunday: []
                                                            });

  const [timeMarkerPOS,setTimeMarkerPOS] = useState(0);

const structureScheduleData = (scheduleData:ScheduleData) => {
  const structured:Record<Day,(any | null)[]> = {
                                                  Monday: [],
                                                  Tuesday: [],
                                                  Wednesday: [],
                                                  Thursday: [],
                                                  Friday: [],
                                                  Saturday: [],
                                                  Sunday: []
                                                };

  Object.values(scheduleData.schedulePeriods).forEach(period => {
    const day = period.dayOfWeek.charAt(0).toUpperCase() + period.dayOfWeek.slice(1);
    structured[day as Day].push(period);
  });

  events?.map((e)=>{
    if (e.fullDay) return
    structured[new Date(e.startDate).toLocaleString('en-US', { weekday: 'long' }) as Day].push(e);
  })

  Object.keys(structured).forEach(day => {
    structured[day as Day].sort((a, b) => getTimeInMinutes(a.startTime) - getTimeInMinutes(b.startTime));
  });

  Object.keys(structured).forEach(day => {
    structured[day as Day] = getOverlappingPeriods(structured[day as Day]);
  });

  return structured;
};

  useEffect(() => {
    if (scheduleData?.schedulePeriods) {
      const structured = structureScheduleData(scheduleData);
      setSchedule(structured);
    }
  }, [scheduleData]);

  useEffect(() => {
    setTimeMarkerPOS(handleTimeMarkerPOS(timetableLayout));
    const interval = setInterval(() => {
      setTimeMarkerPOS(handleTimeMarkerPOS(timetableLayout));
    }, 60 * 1000);
    return () => clearInterval(interval);
  }, [timetableLayout]);

  const handleOutsideClick = () => {
    setSelectedClass(undefined);
  };

  function generateHourlySlots(startTime: string, endTime: string): string[] {
    const result = [];

    const [startHour, startMinute] = startTime.split(':').map(Number);
    const [endHour, endMinute] = endTime.split(':').map(Number);

    const totalStartMinutes = startHour * 60 + startMinute;
    const totalEndMinutes = endHour * 60 + endMinute;

    for (let minutes = totalStartMinutes; minutes < totalEndMinutes; minutes += 60) {
      const hour = Math.floor(minutes / 60);
      const min = minutes % 60;
      result.push(
        `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`
      );
    }

    return result;
  }

  // useEffect(() => {
  //   const orderedEvents = orderAllDayEvents(events,scheduleData.weekStartDate,scheduleData.weekEndDate)
  //   setOrderedEvents(orderedEvents)
  // }, [events]);
  
  
  return (
    <Box
      ref={ref}
      className={`${styles.timegridContainer} scrollbar-hide`}
      onClick={handleOutsideClick}
    >
      <Paper
        variant="outlined"
        className={styles.timegridPaper}
        style={{
          '--timegrid-border-color': theme.palette.borderColor,
          '--timegrid-primary-light': theme.palette.primary.light,
          '--timegrid-primary-main': theme.palette.primary.main,
          '--timegrid-primary-dark': theme.palette.primary.dark,
        } as React.CSSProperties}
      >
        <Box className={styles.timegridStickyHeader}>
          {selectedCalendarsCount > 1 &&
            <div className={styles.timegridCalendarNameWrapper}>
              <div className={styles.timegridCalendarName}>
                <span>{calendarName}</span>
                <IconButton
                  size="small"
                  className={styles.timegridCloseButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCalendars(prev => prev.filter(item => item !== calendarName))
                  }}
                >
                  <CloseIcon className={styles.timegridCloseIcon} />
                </IconButton>
              </div>
            </div>}
          <Box className={`${styles.timegridHeaderRow} scrollbar-hide`}>
            {tableIndex % 3 === 0 &&
              <Box className={styles.timegridISTColumn}>
                <Typography align="center" fontSize={'0.75rem'} variant="body2">IST</Typography>
              </Box>}
            {days.slice(0, displayDays).map((day, index) => {
              const startDate = new Date(scheduleData.weekStartDate)
              const today = new Date()
              const currentDate = addDays(startDate, index)
              return (
                <Box
                  className={styles.timegridDayHeader}
                  key={day}
                  style={{
                    flex: `${isSameDay(today, currentDate) ? 3 : 2}`,
                  }}
                >
                  <Typography className={styles.timegridDayHeaderDay} style={isSameDay(today, currentDate) ? {color:theme.palette.primary.main} : {}} align="center" variant="body2" noWrap>
                    {`${currentDate.toLocaleDateString('en-US', { weekday: selectedCalendarsCount > 1 ? 'short' : 'long' })}`}
                  </Typography>
                  <Typography className={styles.timegridDayHeaderDate} style={isSameDay(today, currentDate) ? {color:theme.palette.primary.main} : {}} align="center" variant="body2" noWrap>
                    {`${currentDate.getDate()}`}
                  </Typography>
                </Box>
              );
            })}
          </Box>
          <Box className={`${styles.timegridHeaderRow} scrollbar-hide`} style={{minHeight:`${allDayRowHeight}px`}}>
            {tableIndex % 3 === 0 &&
              <Box className={styles.timegridISTColumn}>
                <Typography className={styles.timegridTimeColumnLabel} style={{paddingRight:0}}>All day</Typography>
              </Box>}
            {days.slice(0, displayDays).map((day, dayIndex) => {
              const startDate = new Date(scheduleData.weekStartDate)
              const today = new Date()
              const currentDate = addDays(startDate, dayIndex)
              return (
                <Box
                  key={dayIndex}
                  className={styles.timegridAlldayEventOverlayCell}
                  style={{
                    flex: `${isSameDay(today, currentDate) ? 3 : 2}`,
                    // overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                {orderedEvents[day].map((event: any, eventIndex: number) => {
                  const isEventOverlappsToday = isWithinInterval(today, { start: new Date(event.startDate), end: new Date(event.endDate) })
                  const isEventStartsOnToday = isSameDay(today, new Date(event.startDate))
                  const isEventEndsOnToday = isSameDay(today, new Date(event.endDate))
                  let widthFraction = Math.min(differenceInDays(min([new Date(event.endDate),new Date(scheduleData.weekEndDate)]),currentDate) + 1, differenceInDays(new Date(scheduleData.weekEndDate),currentDate) + 1);
                  if ((isEventOverlappsToday || isEventEndsOnToday) && !isEventStartsOnToday && isWithinInterval(new Date(event.endDate), { start: new Date(scheduleData.weekStartDate), end: new Date(scheduleData.weekEndDate) })) {
                    widthFraction = widthFraction + 0.5
                  } else if (isEventStartsOnToday) {
                    widthFraction = 1 + (2/3)*Math.min(differenceInDays(min([new Date(event.endDate),new Date(scheduleData.weekEndDate)]),currentDate), differenceInDays(new Date(scheduleData.weekEndDate),currentDate))
                  }
                  return (<React.Fragment key={eventIndex}>
                        <ConnectTooltip open={selectedClass?.id === event.id} title={<EventDetailsCard event={dummyEvent}/>} placement="auto" sx={{
                          '& .MuiTooltip-tooltip': {
                            padding: 0,
                          },
                        }}>
                        <Box
                          key={`${day}-${eventIndex}`}
                          className={styles.timegridAlldayEventBlock}
                          style={{
                            width: `calc(100% * ${widthFraction} - 4.6px)`,
                            position: 'absolute',
                            left: `0`,
                            top: `${allDayEventPadding[event.id] + 1.6}px`,
                            '--timegrid-class-color': "#FCE2CC",
                            '--timegrid-class-color-darkened': "#FCE2CC",
                          } as React.CSSProperties}
                          onClick={(e: React.MouseEvent) => {
                            e.stopPropagation();
                            if (selectedClass?.id !== event.id) {
                                setSelectedClass(event);
                            } else {
                              setSelectedClass(undefined)
                            }
                          }}
                        >
                          <Box className={styles.timegridAlldayEventContent} style={{width:'100%'}}>
                            <Box className={styles.timegridClassDetails}>
                              <p className={styles.timegridClassStrong} style={{overflow:'hidden',maxWidth:'100%'}} >{event.name}</p>
                            </Box>
                          </Box>
                        </Box>
                        </ConnectTooltip>
                  </React.Fragment>)
                })}
                </Box>
              )
            })}
          </Box>
        </Box>

        <Box className={styles.timegridMainContent}>
          <Box
            className={styles.timegridTimeMarkerContainer}
            style={{ '--timegrid-time-marker-pos': `${timeMarkerPOS - 8}px` } as React.CSSProperties}
          >
            {tableIndex % 3 === 0 && <Box className={styles.timegridTimeMarkerLabelContainer}>
              <Typography className={styles.timegridTimeMarkerLabel}>{new Date().getHours().toString().padStart(2, '0')} : {new Date().getMinutes().toString().padStart(2, '0')}</Typography>
            </Box>}
            <Box className={styles.timegridTimeMarkerLine} />
          </Box>
          {generateHourlySlots(data.schoolStartTime, data.schoolEndTime).map((time, index) => {
            const currentTime = new Date()
            const targetHour = parseInt(time.split(':')[0]);
            const displayTime = (currentTime.getHours() === targetHour && currentTime.getMinutes() < 15) || (currentTime.getHours() + 1 === targetHour && currentTime.getMinutes() > 50) ? '' : time
            return (
              <Box
                key={time}
                className={styles.timegridHourlySlot}
              >
                {tableIndex % 3 === 0 &&
                  <Box className={styles.timegridTimeColumn}>
                    <Typography className={styles.timegridTimeColumnLabel}>{displayTime}</Typography>
                  </Box>}
                {days.slice(0, displayDays).map((day, dayIndex) => {
                  const startDate = new Date(scheduleData.weekStartDate)
                  const today = new Date()
                  const currentDate = addDays(startDate, dayIndex)
                  return (<Box
                    key={day}
                    className={styles.timegridDayCell}
                    style={{
                      flex: `${isSameDay(today, currentDate) ? 3 : 2}`,
                    }}
                  >
                    {[...Array(4)].map((_, i) => (
                      <Box
                        key={i}
                        className={styles.timegridQuarterHourLine}
                      />
                    ))}
                  </Box>
                  )
                })}
              </Box>
            )
          })}
          <Box
            className={styles.timegridOverlayContainer}
          >
            {tableIndex % 3 === 0 && <Box className={styles.timegridOverlayEmptyColumn}></Box>}
            {days.slice(0, displayDays).map((day, dayIndex) => {
              const startDate = new Date(scheduleData.weekStartDate)
              const today = new Date()
              const currentDate = addDays(startDate, dayIndex)
              return (
                <Box
                  key={dayIndex}
                  className={styles.timegridDayOverlayCell}
                  style={{
                    flex: `${isSameDay(today, currentDate) ? 3 : 2}`,
                  }}
                >
                  {schedule[day].map((group: any[], groupIndex: number) => {
                    const numberOfOverlappingEvents = group.length
                    return (<React.Fragment key={groupIndex}>
                      {group.map((classData: any, classIndex: number) => {
                        const schoolStart = getTimeInMinutes(data.schoolStartTime)
                        const start = getTimeInMinutes(classData.startTime)
                        const end = getTimeInMinutes(classData.endTime)
                        const heightFraction = (end - start) / 60;
                        const classColor = scheduleData.subjects[classData.subjectId]?.color || '#C7D2FE';
                        const darkenedClassColor = darken(classColor, 0.1);

                        return (
                          <ConnectTooltip open={selectedClass?.id === classData.id} title={<EventDetailsCard event={dummyEvent}/>} placement="auto" sx={{
                            '& .MuiTooltip-tooltip': {
                              padding: 0,
                            },
                          }}>
                          {classData?.type === 'event' && classData?.fullDay === false ? (
                          <Box
                            key={`${day}-${classIndex}`}
                            className={styles.timegridClassBlock}
                            style={{
                              width: `calc((100% / ${numberOfOverlappingEvents}) - 4px)`,
                              height: `calc(${heightFraction * 102}px - 1px)`,
                              top: `${(start - schoolStart) * (102 / 60)}px`,
                              left: `calc(${100 * classIndex}% / ${numberOfOverlappingEvents})`,
                              '--timegrid-class-color': classColor,
                              '--timegrid-class-color-darkened': darkenedClassColor,
                            } as React.CSSProperties}
                          >
                            <Box className={styles.timegridClassContent}>
                                <Box className={styles.timegridClassDetails}>
                                  <strong className={styles.timegridClassStrong}>{classData.name}</strong>
                                  <span className={styles.timegridClassSpan}>{classData.description}</span>
                                </Box>
                            </Box>
                          </Box>
                          ):classData?.type !== 'event' ? (
                            <Box
                            key={`${day}-${classIndex}`}
                            className={styles.timegridClassBlock}
                            style={{
                              width: `calc((100% / ${numberOfOverlappingEvents}) - 4px)`,
                              height: `calc(${heightFraction * 102}px - 1px)`,
                              top: `${(start - schoolStart) * (102 / 60)}px`,
                              left: `calc(${100 * classIndex}% / ${numberOfOverlappingEvents})`,
                              '--timegrid-class-color': classColor,
                              '--timegrid-class-color-darkened': darkenedClassColor,
                            } as React.CSSProperties}
                            onClick={(e: React.MouseEvent) => {
                              e.stopPropagation();
                              if (classData) {
                                if (isPast(currentDate) || isSameDay(currentDate, today)) {
                                  console.log('previous_past_class_data')
                                  setIsModalOpen('previous_class_data')
                                }
                                else{
                                  console.log('feature_class_data',classData)
                                  setSelectedClass(classData);
                                }
                              }
                            }}
                          >
                            <Box className={styles.timegridClassContent}>
                              {role.current === 'student' ?
                                <Box className={styles.timegridClassDetails}>
                                  <strong className={styles.timegridClassStrong}>{scheduleData.subjects[classData.subjectId].name}</strong>
                                  <span className={styles.timegridClassSpan}>{scheduleData.teachers[classData.teacherId].name}</span>
                                  <span className={styles.timegridClassSpan}>{scheduleData.rooms[classData.roomId].name}</span>
                                </Box> :
                                <Box className={styles.timegridClassDetails}>
                                  <strong className={styles.timegridClassStrong}>{scheduleData.subjects[classData.subjectId].name}</strong>
                                  <span className={styles.timegridClassSpan}>{classData.class}</span>
                                  <span className={styles.timegridClassSpan}>{scheduleData.rooms[classData.roomId].name}</span>
                                </Box>
                              }
                              {isSameDay(currentDate, today) || isPast(currentDate) && <Box className={styles.timegridButtonContainer}>
                                <Button
                                  variant="outlined"
                                  size="small"
                                  className={styles.timegridButtonH}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectClass(classData);
                                  }}
                                >
                                  H
                                </Button>
                                <Button
                                  variant="outlined"
                                  size="small"
                                  className={styles.timegridButtonC}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectClass(classData);
                                  }}
                                >
                                  C
                                </Button>
                              </Box>}
                            </Box>
                          </Box>
                          ):<></>}
                          </ConnectTooltip>
                        )
                      })}
                    </React.Fragment>)
                  })}
                  {data.breaks.map((breakData, breakIndex) => {
                    if (data.weekSchedule[dayIndex].isHoliday) return <React.Fragment key={breakIndex}></React.Fragment>
                    const schoolStart = getTimeInMinutes(data.schoolStartTime)
                    const start = getTimeInMinutes(breakData.startTime)
                    const end = getTimeInMinutes(breakData.endTime)
                    const heightFraction = (end - start) / 60;

                    if (breakData.label === "Assembly") {
                      return (
                        <Box
                          key={`${day}-assembly-${breakIndex}`}
                          className={styles.timegridBreakAssembly}
                          style={{
                            height: `${(heightFraction * 102) - 1}px`,
                            top: `${(start - schoolStart) * (102 / 60)}px`,
                          } as React.CSSProperties}
                          onClick={(e: React.MouseEvent) => {
                              e.stopPropagation();
                              handleSelectClass({
                                'id': 'fdf47ac5-360d-4dff-8d27-4cb8f9748fb8',
                                'dayOfWeek': `${day.toLocaleLowerCase() as DayOfWeek}`,
                                'periodNumber': 1,
                                'startTime': '08:15',
                                'endTime': '08:30',
                                'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
                                'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
                                'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
                              });
                            }}
                        >
                          {/* Left edge: green and white diagonal stripes */}
                          <Box className={styles.timegridBreakAssemblyLeftEdge} />
                          {/* Content area */}
                          <Box className={styles.timegridBreakAssemblyContent}>
                            <Box className={styles.timegridBreakAssemblyDetails}>
                              <p className={styles.timegridBreakAssemblyLabel}>Assembly</p>
                              {/* <span style={{ fontSize: '0.5rem' }}>{breakData.startTime} - {breakData.endTime}</span> */}
                            </Box>
                          </Box>
                        </Box>
                      );
                    }
                    return (<Box
                      key={`${day}-${breakIndex}`}
                      className={styles.timegridBreakAssembly}
                      style={{
                        height: `${(heightFraction * 102) - 1}px`,
                        top: `${(start - schoolStart) * (102 / 60)}px`,
                      } as React.CSSProperties}
                    >
                      <Box className={styles.timegridBreakCommonBackground}>
                        <Box className={styles.timegridBreakCommonContentWrapper}>
                          <Box
                            className={styles.timegridBreakCommonContent}
                            style={{
                              padding: heightFraction >= 0.5 ? '8px 0px 0px 3px' : '0px 0px 0px 3px',
                              '--timegrid-break-label-line-height': heightFraction >= 0.5 ? 1 : `${heightFraction * 102}px`,
                            } as React.CSSProperties}
                            onClick={(e: React.MouseEvent) => {
                              e.stopPropagation();
                              handleSelectClass({
                                'id': 'fdf47ac5-360d-4dff-8d27-4cb8f9748fb8',
                                'dayOfWeek': `${day.toLocaleLowerCase() as DayOfWeek}`,
                                'periodNumber': 1,
                                'startTime': '08:15',
                                'endTime': '08:30',
                                'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
                                'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
                                'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
                              });
                            }}
                          >
                            <Typography className={styles.timegridBreakCommonLabel}>{breakData.label}</Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>)
                  })}
                </Box>
              )
            })}
          </Box>
        </Box>
      </Paper>
    </Box>
  )
};

export default TimetableGrid;