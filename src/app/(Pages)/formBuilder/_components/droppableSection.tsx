import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { InputBase, useTheme } from '@mui/material';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { FormSection } from '../types'; // Assuming FormSection type is defined here

import styles from './formbuilder12.module.css'
import { useEffect, useState } from 'react';
import { useFormBuilder } from '../context';

export default function DroppableSection({ sectionId, section, onDelete, onClick, children }: { sectionId: string, section: FormSection, onDelete: (sectionId: string) => void, onClick: () => void, children: React.ReactNode }) {
  const {
    attributes,
    listeners,
    over,
    setActivatorNodeRef,
    setNodeRef: setDraggableRef,
  } = useDraggable({ id: sectionId, data: { type: 'section' } });

  const {
    setNodeRef: setDroppableRef,
  } = useDroppable({ id: sectionId, data: { type: 'section' } });
  const {setSectionCaption} = useFormBuilder()

  const theme = useTheme();
  const [caption, setCaption] = useState(section.caption);

  useEffect(() => {
    const debounce = setTimeout(() => {
      setSectionCaption(sectionId,caption);
    }, 500);
    return () => {
      clearTimeout(debounce);
    }
  }, [caption]);

  const setRefs = (node: HTMLElement | null) => {
    setDraggableRef(node);
    setDroppableRef(node);
  };

  return (
    <div ref={setRefs} {...attributes} onClick={onClick} id={sectionId} className={styles.droppableSection}>
      <div className={styles.headerContainer}>
        <div ref={setActivatorNodeRef} {...listeners} className={styles.dragHandleContainer} style={{ backgroundColor: theme.palette.primary.light }}>
          <div className={styles.dragIconWrapper}>
            <DragIndicatorIcon sx={{ fontSize: '16px' }} />
          </div>
          <h3 className={styles.sectionTitle}>Section</h3>
        </div>
        <button
          onClick={() => onDelete(sectionId)}
          className={`${styles.deleteButton} ${styles.sectionDeleteButtonIcon}`}
          style={{ backgroundColor: theme.palette.primary.light }}
          title="Delete section"
          aria-label="Delete section"
        >
          <DeleteForeverIcon style={{color:'var(--connect-color--background-white)'}} />
        </button>
      </div>
      <div className={styles.contentContainer} style={{ borderColor: theme.palette.borderColor }}>
        <InputBase
          fullWidth
          className={styles.sectionInputField}
          placeholder={`Enter section name...`}
          value={caption}
          onChange={(e) => {
            setCaption(e.target.value);
          }}
        />
        {children}
      </div>
    </div>
  );
}