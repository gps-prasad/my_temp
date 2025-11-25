'use client';

import { DndContext, DragOverlay, useDndContext, PointerSensor, TouchSensor, useSensor, useSensors, pointerWithin } from '@dnd-kit/core';
import { useState } from 'react';
import DroppableCanvas from './droppableCanvas';
import RowDroppable from './draggableRow';
import { useFormBuilder } from '../context';
import FieldItem from './fieldItem';
import DroppableSection from './droppableSection';
import { getSectionFromId } from '../helpers';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import CustomBreadcrumbs from '@/app/components/breadcrumbs';
import { Box, Button, ListItemIcon, MenuItem, Select, Stack, Typography, useTheme } from '@mui/material';
import { FormFieldDetailsForm } from './forms';
import { FormRow } from '../types';
import styles from './formbuilder12.module.css'
import SidePanelToggleButton from '@/app/components/sidePanelToggleButton';
import FormFieldsPanel from './formFieldsPanel';

export default function Index() {
    const { swapPair, deleteElement, deleteRow, reorderSectionRows, sections, addElementToSection, addRowToCanvas, addElementToCanvas, addElementToRowInSection, reorderDifferentSectionRows, reorderSections, updateRowItems, deleteSection, setSelectedElement, fields, setFields} = useFormBuilder();
    const [isPanelsOpen,setIsPanelsOpen] = useState({leftSide:false,rightSide:false});
    const {active} = useDndContext()
    const theme = useTheme()

    const [activeDragRow,setActiveDragRow] = useState(false);

    const sensors = useSensors(
      useSensor(PointerSensor),
      useSensor(TouchSensor, {
        activationConstraint: {
          delay: 0,
          tolerance: 1,
        },
      })
    );

    const handleDragEnd = (event: any) => {
      setActiveDragRow(false)
      const { over, active } = event;
      console.log(active,over)
      if (!over || !active || active.id === over.id) return;

      // If dropping a new element into the row'
      if (over?.data?.current?.type === 'row' && active?.data?.current?.type === 'field' ) {
        const [fromField] = fields.filter(f => f.id === active.id)
        addElementToRowInSection(over.data.current.sectionId,over?.data?.current?.rowIndex,fromField);
        setFields(prev => prev.filter(f => f.id !== active.id))
      }
      else if (over?.data?.current?.type === 'section' && active?.data?.current?.type === 'field') {
        const [fromField] = fields.filter(f => f.id === active.id)
        addElementToSection(over.id,fromField)
        setFields(prev => prev.filter(f => f.id !== active.id))
      }
      else if (over?.data?.current?.type === 'canvas' && active?.data?.current?.type === 'field') {
        const [fromField] = fields.filter(f => f.id === active.id)
        addElementToCanvas(fromField)
        setFields(prev => prev.filter(f => f.id !== active.id))
      }
      else if (over?.data?.current?.type === 'section' && active?.data?.current?.type === 'formField') {
        const activeRowId = active.data?.current?.rowIndex
        if (activeRowId == null) return
        const activeRow = getSectionFromId(active?.data?.current?.sectionId,sections)?.rows[active?.data?.current?.rowIndex]
        if (!activeRow) return null
        const oldIndex = activeRow.items.findIndex(I => I.id === active.id)
        const oldRowpdatedItems = [...activeRow?.items]
        const [moved] = oldRowpdatedItems.splice(oldIndex,1)
        addElementToSection(over.id,moved)
        updateRowItems(active?.data?.current?.sectionId,active?.data?.current?.rowIndex,oldRowpdatedItems)
      }
      else if (over?.data?.current?.type === 'canvas' && active?.data?.current?.type === 'formField') {
        const activeRowId = active.data?.current?.rowIndex
        if (activeRowId == null) return
        const activeRow = getSectionFromId(active?.data?.current?.sectionId,sections)?.rows[active?.data?.current?.rowIndex]
        if (!activeRow) return null
        const oldIndex = activeRow.items.findIndex(I => I.id === active.id)
        const oldRowpdatedItems = [...activeRow?.items]
        const [moved] = oldRowpdatedItems.splice(oldIndex,1)
        addElementToCanvas(moved)
        updateRowItems(active?.data?.current?.sectionId,active?.data?.current?.rowIndex,oldRowpdatedItems)
        return null
      }
      else if (over?.data?.current?.type === 'formFieldsPanel' && active?.data?.current?.type === 'field') {
        return
      }
      else if (over?.data?.current?.type === 'row' && active.data?.current?.type === 'formField') {
        const activeRowId = active.data?.current?.rowIndex
        const overRowId = over.data?.current?.rowIndex
        if (activeRowId == null || (activeRowId === overRowId && active.data?.current?.sectionId === over.data?.current?.sectionId)) return
        const activeRow = getSectionFromId(active?.data?.current?.sectionId,sections)?.rows[active?.data?.current?.rowIndex]
        const overRow = over?.data?.current?.row as FormRow
        if (!overRow || !activeRow) return null
        if (overRow.items.length === 2) return null
        const oldIndex = activeRow.items.findIndex(I => I.id === active.id)
        const newIndex = overRow.items.findIndex(I => I.id === over.id)
        const newRowpdatedItems = [...overRow?.items]
        const oldRowpdatedItems = [...activeRow?.items]
        const [moved] = oldRowpdatedItems.splice(oldIndex,1)
        newRowpdatedItems.splice(newIndex,0,{...moved})
        updateRowItems(over?.data?.current?.sectionId,over?.data?.current?.rowIndex,newRowpdatedItems)
        updateRowItems(active?.data?.current?.sectionId,active?.data?.current?.rowIndex,oldRowpdatedItems)
        return null
      }

    // Handle section reordering
    if (active?.data?.current?.type === 'section') {
      let overSectionId = undefined
      if (over?.data?.current?.type === 'section') {
        overSectionId = over.id
      }
      else if (over?.data?.current?.type === 'row' || over?.data?.current?.type === 'formField') {
        overSectionId = over?.data?.current?.sectionId
      }
      if (!overSectionId) return
      const activeSection = sections.find(s => s.id === active.id)
      const overSection = sections.find(s => s.id === overSectionId)
      if (activeSection && overSection) {
        const oldIndex = sections.findIndex(s => s.id === active.id)
        const newIndex = sections.findIndex(s => s.id === overSectionId)
        const updatedSections = [...sections]
        const [moved] = updatedSections.splice(oldIndex,1);
        updatedSections.splice(newIndex,0,moved)
        reorderSections(updatedSections)
      }
    } 

  // Handle row reordering
  if (active?.data?.current?.type === 'row') {
    const activeRow = active?.data?.current?.row
    let overRow
    if (over?.data?.current?.type === 'row') {
      overRow = over?.data?.current?.row
    }
    if (activeRow && overRow) {
      if (active?.data?.current?.sectionId === over?.data?.current?.sectionId) {
        const section = getSectionFromId(active?.data?.current?.sectionId,sections)
        if (!section) return null
        const oldIndex = active?.data?.current?.rowIndex
        const newIndex = over?.data?.current?.rowIndex
        const updatedRows = [...section.rows];
        const [moved] = updatedRows.splice(oldIndex, 1);
        updatedRows.splice(newIndex,0,{...moved})
        reorderSectionRows(active?.data?.current?.sectionId,updatedRows)
        return null
      }
      else {
        const oldSection = getSectionFromId(active?.data?.current?.sectionId,sections)
        const newSection = getSectionFromId(over?.data?.current?.sectionId,sections)
        if (!oldSection || !newSection) return null
        const oldIndex = active?.data?.current?.rowIndex
        const newIndex = over?.data?.current?.rowIndex
        const updatedOldSectionRows = [...oldSection.rows]
        const updatedNewSectionRows = [...newSection.rows]
        const [moved] = updatedOldSectionRows.splice(oldIndex,1)
        updatedNewSectionRows.splice(newIndex,0,moved)
        reorderDifferentSectionRows(active?.data?.current?.sectionId,over?.data?.current?.sectionId,updatedOldSectionRows,updatedNewSectionRows)
      }
    }
    else if (over?.data?.current?.type === 'section') {
        if (active?.data?.current?.sectionId === over.id) return
        const oldSection = getSectionFromId(active?.data?.current?.sectionId,sections)
        const newSection = getSectionFromId(over.id,sections)
        if (!oldSection || !newSection) return null
        const oldIndex = active?.data?.current?.rowIndex
        const updatedOldSectionRows = [...oldSection.rows]
        const [moved] = updatedOldSectionRows.splice(oldIndex,1)
        const updatedNewSectionRows = [...newSection.rows,moved]
        reorderDifferentSectionRows(active?.data?.current?.sectionId,over.id,updatedOldSectionRows,updatedNewSectionRows)
    }
    else if (over?.data?.current?.type === 'canvas') {
      const oldSection = getSectionFromId(active?.data?.current?.sectionId,sections)
      if (!oldSection) return null
      const oldIndex = active?.data?.current?.rowIndex
      const [moved] = oldSection.rows.splice(oldIndex,1)
      addRowToCanvas(moved)
      deleteRow(active?.data?.current?.sectionId,oldIndex)
      return null
    }
  }
    };


    const renderElement = (item: any) => {
        switch (item.type) {
        case 'input':
            return <input className="border p-1 w-full" placeholder="Input" />;
        case 'textarea':
            return <textarea className="border p-1 w-full" placeholder="Textarea" />;
        case 'checkbox':
            return (
            <label className="flex items-center gap-1">
                <input type="checkbox" />
                Checkbox
            </label>
            );
        default:
            return null;
        }
    };

  return (
    <Box className={styles.scrollbarHide}
      sx={{ backgroundColor: "white", color: "black", minHeight: "100%", overflowY:'auto' }}
    >
    <Box sx={{ width: "100%", height: "100%",display:'flex', flexDirection:'column', overflowY:'auto' }}>
      <CustomBreadcrumbs classNames={styles.stickyTop} />

      <Box className={styles.scrollbarHide} sx={{flex:1,display:'flex',flexDirection:'column', overflowY:'auto' }}>
      <Box display="flex" justifyContent="space-between" style={{padding:'16px 24px 16px 16px'}}>
        <Box display="flex" width={'100%'} alignItems="center" justifyContent={"space-between"} gap={2}>
        <div className={`${styles.flexCenter} ${styles.bgGray100} ${styles.roundedMd} ${styles.wFit} ${styles.shadowSm} relative`}>
          <Select
            id="demo-simple-select"
            value={0}
            variant="outlined"
            onChange={()=>{}}
            style={{ width: '272px', height: '32px', boxShadow: 'none' }}
          >
            <MenuItem key={0} value={0}>
              <ListItemIcon style={{ minWidth: 24 }}>Table</ListItemIcon>
            </MenuItem>
          </Select>
        </div>
        <Box display={'flex'} gap={"0.5rem"}>
          <Button variant='outlined' size='small'>Preview</Button>
          <Button variant='contained' size='small'>Save</Button>
        </Box>
        </Box>
      </Box>

      <Box
        display="flex"
        sx={{ width: "100%", borderTop: `1px solid ${theme.palette.borderColor}`, flex:1, overflowY: "auto",overflowX:'hidden', position:'relative' }} className={styles.scrollbarHide}
      >
        <SidePanelToggleButton isOpen={isPanelsOpen.leftSide} handleClick={()=>setIsPanelsOpen(prev => ({...prev,leftSide: !prev.leftSide}))} toggleButtonStyles={{left:isPanelsOpen.leftSide?'calc(max(272px, 20%))':'0px',top:'50%',transform:'translateX(-50%)'}} indicatorBarStyles={{left:'0px'}}/>
        <DndContext sensors={sensors} collisionDetection={pointerWithin} onDragStart={(e)=>{setActiveDragRow(true)}} onDragEnd={handleDragEnd}>
          {/* Sidebar */}
          <FormFieldsPanel isPanelsOpen={isPanelsOpen}/>

        <Box sx={{ width: '100%',minHeight:'100%', overflow: "auto",padding:'24px' }} className={styles.scrollbarHide}>
          {/* Canvas Area */}
          <div className="col-span-2 h-[100%] overflow-y-auto">
            <DroppableCanvas>
            {sections.map(section => (
            <DroppableSection key={section.id} section={section} onDelete={deleteSection} onClick={()=>setSelectedElement(section)} sectionId={section.id}>
            {section.rows.map((row,index) => (
              <RowDroppable key={index} id={section.id+index.toString()} rowIndex={index} row={row} sectionId={section.id} onDelete={()=>deleteRow(section.id,index)}>
                  {row.items.length === 2?(
                  <>
                  <div key={row.items[0].id} id={row.items[0].id.toLocaleString()} className={styles.wHalf}>
                    <FieldItem field={row.items[0]} sectionId={section.id} rowIndex={index} onDelete={()=>deleteElement(section.id,index,row.items[0].id.toLocaleString())}>{renderElement(row.items[0].type)}</FieldItem>
                  </div>
                  <SwapHorizIcon className={styles.cursorPointer} width={15} height={15} onClick={()=>swapPair(section.id,index)} />
                  <div key={row.items[1].id} id={row.items[1].id.toLocaleString()} className={styles.wHalf}>
                    <FieldItem field={row.items[1]} sectionId={section.id} rowIndex={index} onDelete={()=>deleteElement(section.id,index,row.items[1].id.toLocaleString())}>{renderElement(row.items[1].type)}</FieldItem>
                  </div>
                  </>)
                  :row.items.length === 1 ?(<>
                  <div key={row.items[0].id} id={row.items[0].id.toLocaleString()} className={styles.wFull}>
                    <FieldItem field={row.items[0]} sectionId={section.id} rowIndex={index} onDelete={()=>deleteElement(section.id,index,row.items[0].id.toLocaleString())}>{renderElement(row.items[0].type)}</FieldItem>
                  </div></>)
                  :row.items.length === 0 ?(
                  <div className={`${styles.wFull} ${styles.h50} ${styles.bgGray100}`}>
                  </div>):<></>}
              </RowDroppable>
            ))}
            </DroppableSection>
            ))}
            </DroppableCanvas>
          </div>
        </Box>
        <DragOverlay dropAnimation={{ duration: 0,}}>
          {activeDragRow && (
            <Box sx={{border:`1px solid ${theme.palette.primary.light}`}} className="bg-white shadow-md px-4 py-2 rounded">
              <Typography variant='body2'>Dragging Element: {JSON.stringify(active?.data)}</Typography>
              <Typography variant='caption' display={'block'}>Type</Typography>
            </Box>
          )}
        </DragOverlay>
        </DndContext> 
        <SidePanelToggleButton isOpen={isPanelsOpen.rightSide} handleClick={()=>setIsPanelsOpen(prev => ({...prev,rightSide: !prev.rightSide}))} toggleButtonStyles={{right:isPanelsOpen.rightSide?'calc(max(272px, 20%))':'0px',top:'50%',transform:'translateX(50%)'}} indicatorBarStyles={{right:'0px'}}/>
          
        <Box
          sx={{
            width:'20%',
            minWidth: 'calc(max(272px, 20%))',
            maxHeight: "100%",
            overflowY: "auto",
            borderLeft: `1px solid ${theme.palette.borderColor}`,
            display: isPanelsOpen.rightSide?'flex':'none',
            flexDirection:'column',
            scrollbarWidth:'none'
          }}
        >
        <Stack className='w-[100%] border-b-2 sticky top-0 z-10 py-[8px] px-[16px]' direction={"row"} sx={{justifyContent: "space-between",alignItems: "start",backgroundColor:'background.default',borderColor:theme.palette.borderColor}}>
            <Typography variant="subtitle1">Properties</Typography>
        </Stack>
          <Stack display={'flex'} flexDirection={'column'} gap={1} >
            <FormFieldDetailsForm/>
          </Stack>
        </Box>
      </Box>
      </Box>
      </Box>
    </Box>
  );
}