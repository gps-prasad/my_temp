'use client';

import React from 'react';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { useDndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import { FormRow } from '../types';
import styles from './formbuilder12.module.css'

export default function RowDroppable({
  id,
  rowIndex,
  row,
  children,
  onDelete,
  sectionId,
}: {
  id: string;
  rowIndex: number;
  row: FormRow;
  children: React.ReactNode;
  onDelete: () => void;
  sectionId: string;
}) {

  const { attributes, listeners, setNodeRef: setDraggableRef } = useDraggable({
    id,
    data: {
      type: 'row',
      rowIndex,
      row,
      sectionId,
    },
  });

  // Droppable setup
  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: id.toString(),
    data: {
      type: 'row',
      rowIndex,
      row,
      sectionId,
    },
  });

  const { active } = useDndContext();
  const isDroppable = active && active.data?.current?.type === 'field';
  
  // Combine draggable and droppable refs
  const setRefs = (node: HTMLElement | null) => {
    setDraggableRef(node);
    setDroppableRef(node);
  };

  return (
    <div
      ref={setRefs}
      id={id}
      {...attributes}
      className={`${styles.rowDroppableContainer} ${isDroppable ? styles.droppableBorder : styles.defaultBorder}`}
    >
      <div {...listeners} className={styles.dragHandle}>
        <DragIndicatorIcon fontSize='small' />
      </div>
      <div className={styles.contentArea}>
        {children}
      </div>
      <button
        onClick={onDelete}
        className={`${styles.deleteButton} ${styles.rowContainerDeleteButton}`}
        title="Delete row"
        aria-label="Delete row"
      >
        <DeleteForeverIcon />
      </button>
    </div>
  );
}