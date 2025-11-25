"use client";
import React, { useState } from "react";
import { Box, useTheme } from "@mui/material";
import { Snackbar, Alert } from "@mui/material";
import TimetableGrid from "./timetableGrid";
import SubjectsDetails from "./subjectsDetails";
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from "@dnd-kit/core";
import { useTimeTableDesignerContext } from "@/app/lib/contextProviders/timeTableDesigner";
import SidePanelToggleButton from "../sidePanelToggleButton";
import styles from './timetablecode.module.css'; // Import the CSS module


export default function TimeTableDesigner() {
  const theme = useTheme();
  const { addSlotToTimetable } = useTimeTableDesignerContext()
  const [subjectFilter, setSubjectFilter] = useState<string>("All");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isRightSidePanelOpen,setIsRightSidePanelOpen] = useState<boolean>(true)

  const onDragEnd = (event:DragEndEvent) => {
    setActiveId(null);
    const {active, over} = event
    if (!active || !over) return
    if (active.data.current?.day!==over.data.current?.day || active.data.current?.timeSlot?.split('-')[0] !== over.data.current?.period.startTime) return
    addSlotToTimetable(active.data.current,over.data.current)
  }

  const onDragstart = (event:DragStartEvent) => {
    setActiveId(event.active.id.toString())
  }

  const handleCloseSnackbar = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
  };
  return (
    <DndContext onDragStart={onDragstart} onDragEnd={onDragEnd}>
      <Box className={styles['design-main-container']}>
        <Box className={`${styles['design-content-area']} scrollbar-hide`}>
          <SidePanelToggleButton
            isOpen={isRightSidePanelOpen}
            handleClick={()=>setIsRightSidePanelOpen(prev => !prev)}
            toggleButtonStyles={{right:isRightSidePanelOpen?'350px':'0px',top:'50%',transform:'translateX(50%)'}}
            indicatorBarStyles={{right:'0px'}}
          />
          <Box className={`${styles['design-grid-container']} scrollbar-hide`}>
            <TimetableGrid/>
          </Box>

          <Box
            className={`${styles['design-subjects-panel']} scrollbar-hide`}
            sx={{ borderLeft: `1px solid ${theme.palette.borderColor}` }} // Keeping theme-dependent border here
            style={{ display: isRightSidePanelOpen ? 'block' : 'none' }} // Conditional display
          >
            <SubjectsDetails
              subjectFilter={subjectFilter}
              setSubjectFilter={setSubjectFilter}
            />
          </Box>
        </Box>

        <Snackbar
          open={openSnackbar}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          className={styles['design-snackbar']}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity="error"
            className={styles['design-alert']}
          >
            {errorMessage}
          </Alert>
        </Snackbar>
      </Box>
      <DragOverlay>
        {activeId ? (
          <Box className={styles['design-drag-overlay-item']}>
            {activeId}
          </Box>
        ): null}
      </DragOverlay>
    </DndContext>
  );
}
