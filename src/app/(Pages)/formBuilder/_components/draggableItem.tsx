// 'use client';

// import { useDndContext, useDraggable } from '@dnd-kit/core';
// import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
// import { Box, Typography, useTheme } from '@mui/material';

// export default function DraggableItem({ id, label }: { id: string; label: string }) {
//   const { attributes, listeners, setNodeRef } = useDraggable({
//       id:id,
//       data: {
//         type: 'field',
//       },
//     });
//   const { active } = useDndContext();
//   const theme = useTheme();

//   const style = {
//     // transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
//     outline: `${active?.id === id ? `3px solid  ${theme.palette.primary.light}` : `1px solid  ${theme.palette.borderColor}`}`,
//     padding: '0.5rem',
//     background: 'white',
//     cursor: 'grab',
//   };

//   return (
//     <div ref={setNodeRef} className='rounded shadow' style={style} {...listeners} {...attributes}>
//       <Box sx={{display:'flex',justifyContent:'space-between',justifyItems:'center',gap:1}}>
//         <div className="cursor-grab text-gray-500 flex items-center">
//           <DragIndicatorIcon fontSize='small' className='block' />
//         </div>
//         <div className='flex-1'>
//           <Typography variant='body2' display={'block'}>{label}</Typography>
//           <Typography variant='caption' display={'block'}>Type</Typography>
//         </div>
//       </Box>
//     </div>
//   );
// }

'use client';

import { useDndContext, useDraggable } from '@dnd-kit/core';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { Box, Typography, useTheme } from '@mui/material';
import styles from './formbuilder12.module.css'

export default function DraggableItem({ id, label }: { id: string; label: string }) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: id,
    data: {
      type: 'field',
    },
  });
  const { active } = useDndContext();
  const theme = useTheme();

  // Dynamic style for the outline based on active state
  const outlineStyle = {
    outline: `${active?.id === id ? `3px solid ${theme.palette.primary.light}` : `1px solid ${theme.palette.borderColor}`}`,
  };

  return (
    <div
      ref={setNodeRef}
      className={`${styles.draggableItem} rounded shadow`} // Apply module class and keep Tailwind for rounded/shadow
      style={outlineStyle} // Apply dynamic outline style
      {...listeners}
      {...attributes}
    >
      <Box className={styles.contentWrapper}>
        <div className={styles.dragIndicator}>
          <DragIndicatorIcon fontSize='small' className={styles.dragIcon} />
        </div>
        <div className={styles.textContainer}>
          <Typography variant='body2' display={'block'}>{label}</Typography>
          <Typography variant='caption' display={'block'}>Type</Typography>
        </div>
      </Box>
    </div>
  );
}