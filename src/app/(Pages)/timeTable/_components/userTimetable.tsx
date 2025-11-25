"use client";
import React from "react";
import { Box, Button, IconButton} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { enGB } from 'date-fns/locale';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import TodayIcon from '@mui/icons-material/Today';
import WeekPicker from "./weekPicker";
import TimetableGrid from "./timetableGrid";
import SubjectDetailsForms from "./subjectDetailsForms";
import CustomBreadcrumbs from "@/app/components/breadcrumbs";
import SidePanelToggleButton from "@/app/components/sidePanelToggleButton";
import TimeTableLayoutSelector from "./timeTableLayoutSelector";
import CalendarsManagementTreeViewComponent from "./calendarsManagementTreeViewComponent";
import { useTimeTableContext } from "./_context";
import { formatDateRange } from "./_helpers";
import ModalPopup from "./modalPopup";
import styles from './userTimeTable.module.css';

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

const UserTimetable = () => {
  const { scheduleData, selectedCalendars, showNext, showPrevious, panels, setPanels, openCalendarPopup, setOpenCalendarPopup, selectedClass, setTimeTableContainerRefs, isModalOpen, setIsModalOpen } = useTimeTableContext();

  return (
      <Box className={`${styles.usertimeScrollbarHide} ${styles.usertimeContainer}`}>
        <Box className={styles.usertimeMainContentWrapper}>
          <CustomBreadcrumbs classNames={`${styles.usertimeStickyHeader} ${styles.usertimeBreadcrumbs}`} />
          <Box className={`${styles.usertimeScrollbarHide} ${styles.usertimePanelContainer}`}>
            <SidePanelToggleButton
              isOpen={panels.leftSide}
              handleClick={() => setPanels(prev => ({ ...prev, leftSide: !prev.leftSide }))}
              toggleButtonStyles={{ left: panels.leftSide ? '272px' : '0px', top: '50%', transform: 'translateX(-50%)' }}
              indicatorBarStyles={{ left: '0px' }}
            />
            <Box className={`${styles.usertimeLeftSidePanel} ${panels.leftSide ? '' : styles.usertimePanelHidden}`}>
              <WeekPicker />
              <CalendarsManagementTreeViewComponent />
            </Box>
            <Box className={`${styles.usertimeScrollbarHide} ${styles.usertimeRightContent}`}>
              <Box className={styles.usertimeControlsBar}>
                <Box className={styles.usertimeControlsGroup}>
                  <div className={styles.usertimeWeekControls}>
                    <Button
                      startIcon={<TodayIcon />}
                      size="small"
                      variant="text"
                      className={styles.usertimeWeekButton}
                      onClick={() => { setOpenCalendarPopup(!openCalendarPopup) }}
                    >
                      Week
                    </Button>
                    <Box className={`${styles.usertimeWeekPickerPopup} ${openCalendarPopup ? styles.usertimeWeekPickerPopupVisible : ''}`}>
                      <WeekPicker sx={{"&.MuiDateCalendar-root":{backgroundColor:'white',boxShadow:'0 2px 8px #00000026',borderRadius:'12px'}}}/>
                    </Box>
                    <div className={styles.usertimeNavigationButtons}>
                      <IconButton size="small" className={styles.usertimeIconButton}>
                        <ChevronLeftIcon onClick={showPrevious} fontSize="small" />
                      </IconButton>
                      <IconButton size="small" className={styles.usertimeIconButton}>
                        <ChevronRightIcon onClick={showNext} fontSize="small" />
                      </IconButton>
                    </div>
                    <div className={styles.usertimeDateRangeText}>
                      {formatDateRange(new Date(scheduleData.weekStartDate), new Date(scheduleData.weekEndDate))}
                    </div>
                  </div>
                  <TimeTableLayoutSelector />
                </Box>
              </Box>

              <Box className={`${styles.usertimeTimetableSection} ${styles.usertimeScrollbarHide}`}>
                <SidePanelToggleButton
                  isOpen={panels.rightSide && selectedClass !== undefined}
                  handleClick={() => { if (!panels.rightSide) return; setPanels(prev => ({ ...prev, rightSide: !prev.rightSide })) }}
                  toggleButtonClassNames={styles.usertimeDragHandler}
                  toggleButtonStyles={{ right: panels.rightSide && selectedClass ? '350px' : '0px', top: '50%', transform: 'translateX(50%)' }}
                  indicatorBarStyles={{ right: '0px' }}
                />
                <Box className={`${styles.usertimeTimetableGridsWrapper} ${styles.usertimeScrollbarHide}`}>
                  {selectedCalendars.map((t, i) => {
                    return (
                      <TimetableGrid
                        key={i}
                        tableIndex={i}
                        calendarName={t}
                        ref={el => setTimeTableContainerRefs(el, i)}
                      />
                    )
                  })}
                </Box>
                <Box className={`${styles.usertimeRightSidePanel} ${panels.rightSide && selectedClass ? '' : styles.usertimePanelHidden}`}>
                  <SubjectDetailsForms />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <ModalPopup />
      </Box>
  );
};

export default UserTimetable;