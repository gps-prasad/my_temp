'use client';

import { useDroppable } from '@dnd-kit/core';
// import styles from './droppableCanvas.module.css'; // Import the CSS module
import styles from './formbuilder12.module.css'

export default function DroppableCanvas({ children }: { children: React.ReactNode }) {
    const { setNodeRef } = useDroppable({ id: 'canvas', data: { id: 'canvas',type:'canvas' } });
    // const {} = useFormBuilder() // This line is commented out, so it remains as is.

    return (
        <div
            ref={setNodeRef}
            className={`${styles.droppableCanvas} scrollbar-hide`} // Apply module class and keep Tailwind if needed
        >
            {children}
        </div>
    );
}