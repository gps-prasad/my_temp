import {useDroppable} from '@dnd-kit/core';
import React from 'react';


export default function GridCellDropZone({id,data,children}:{id:string,data:any,children?:React.ReactNode}) {
  const {period,day} = data
  const {setNodeRef,over} = useDroppable({
    id,
    data: {
      day,
      period
    }
  });
  
  return (
    <div
    ref={setNodeRef}
    style={{
        height: "100%",
        width:'100%',
    }}
    >
        {children}
    </div>
  );
}