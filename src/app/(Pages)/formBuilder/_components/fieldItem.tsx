import { useDraggable } from '@dnd-kit/core';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { FormField } from '../types';
import { Stack, Typography } from '@mui/material';
import styles from './formbuilder12.module.css'

export default function FieldItem({
  field,
  onDelete,
  sectionId,
  rowIndex,
  children,
}: {
  field: FormField;
  onDelete?: () => void;
  sectionId: string,
  rowIndex: number;
  children: React.ReactNode
}) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: field.id,
    data: {
      type: 'formField',
      sectionId,
      rowIndex,
    },
  });

  return (
    <div
      ref={setNodeRef}
      id={field.id}
      {...attributes}
      {...listeners}
      className={styles.root}
    >

      {/* Input field */}
      <Stack width={'100%'} display={'flex'} flexDirection={'row'}>
        <Typography style={{fontSize:'14px'}}>{field.label}</Typography>
      </Stack>

      {children}

      {/* Delete button */}
      <button
        onClick={(e)=>{e.stopPropagation();onDelete?.()}}
        className={styles.fieldItemDeleteButton}
        title="Delete field"
        aria-label="Delete field"
      >
        <DeleteForeverIcon />
      </button>
    </div>
  );
}