import { useTheme } from "@mui/material"
import DraggableItem from "./draggableItem"
import { useFormBuilder } from "../context"
import styles from "./formbuilder12.module.css"
import { Box, Stack, Typography } from "@mui/material"
import { useDroppable } from "@dnd-kit/core"

export default function FormFieldsPanel({isPanelsOpen}: {isPanelsOpen: {leftSide: boolean,rightSide: boolean}}) {
    const theme = useTheme()
    const {fields} = useFormBuilder()
    const {
      setNodeRef: setDroppableRef,
    } = useDroppable({ id: 'formFieldsPanel', data: { type: 'formFieldsPanel' } });
    return (
      <Box ref={setDroppableRef} sx={{minWidth: 'calc(max(272px, 20%))',borderRight: `1px solid ${theme.palette.borderColor}`, display: isPanelsOpen.leftSide?'flex':'none', flexDirection:'column' }} height={'100%'} className={styles.scrollbarHide}>
        <Stack className='w-[100%] border-b-2 sticky top-0' direction={"row"} sx={{justifyContent: "space-between",alignItems: "start",backgroundColor:'background.default',borderColor:theme.palette.borderColor,padding:'0.5rem 16px'}}>
          <Typography variant="subtitle1">Fields</Typography>
        </Stack>
        <Stack display={'flex'} flex={1} flexDirection={'column'} gap={1} style={{padding:'0.5rem 16px'}} overflow={'auto'} className={styles.scrollbarHide} >
        {fields.map((item) => (
          <DraggableItem key={item.id} id={item.id} label={item.label} />
        ))}
        </Stack>
      </Box> 
    )
}