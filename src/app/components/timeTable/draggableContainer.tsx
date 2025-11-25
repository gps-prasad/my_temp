import {useDraggable} from '@dnd-kit/core';
import { Box, Typography } from '@mui/material';
import React from 'react';


export default function DraggableContainer({id,data,children}:{id:string,data:any,children?:React.ReactNode}) {
  const {attributes, listeners, setNodeRef, transform} = useDraggable({
    id,
    data: data
  });
  
  return (
    <div ref={setNodeRef} className='h-[100%]' {...listeners} {...attributes}>
      {children}
    </div>
  );
}