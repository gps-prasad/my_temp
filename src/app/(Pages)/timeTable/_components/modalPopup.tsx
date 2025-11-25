import CustomInputLabel from '@/app/components/forms/customInputLabel';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem } from '@mui/material';
import React from 'react'
import { useTimeTableContext } from './_context';
import CustomSelect from '@/app/components/forms/customSelect';
import formStyles from '@/app/styles/forms.module.css';

export default function ModalPopup() {
  const {isModalOpen,setIsModalOpen,selectedClass,scheduleData} = useTimeTableContext()
  return (
    <Dialog
        fullWidth
        open={!!isModalOpen}
        onClose={()=>setIsModalOpen(false)}
        slotProps={{
            paper: {
            component: 'form',
            onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                const formJson = Object.fromEntries((formData as any).entries());
                const email = formJson.email;
                setIsModalOpen(false)
            },
            },
        }}
    >
        {isModalOpen === 'add_class_calendar'?
        <>
            <DialogTitle>Add class timetable</DialogTitle>
            <DialogContent className={formStyles.form}>
                <div className={`${formStyles.inputField} col-span-1`}>
                    <CustomInputLabel>Class</CustomInputLabel>
                    <CustomSelect
                        autoFocus
                        required
                        id="Id"
                        name="teacherID"
                        type="text"
                        fullWidth
                    >
                        <MenuItem value={10}>1</MenuItem>
                        <MenuItem value={20}>2</MenuItem>
                        <MenuItem value={30}>3</MenuItem>
                    </CustomSelect>
                </div>
                <div className={`${formStyles.inputField} col-span-1`}>
                    <CustomInputLabel>Section</CustomInputLabel>
                    <CustomSelect
                        autoFocus
                        required
                        id="Id"
                        name="teacherID"
                        type="text"
                        fullWidth
                    >
                        <MenuItem value={10}>A</MenuItem>
                        <MenuItem value={20}>B</MenuItem>
                        <MenuItem value={30}>C</MenuItem>
                    </CustomSelect>
                </div>
            </DialogContent>
            <DialogActions>
            <Button onClick={()=>setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save</Button>
            </DialogActions>
        </>
        :isModalOpen === 'add_people_calendar'?
        <>
            <DialogTitle>Add people's timetable</DialogTitle>
                <DialogContent className={formStyles.form}>
                    <div className={`${formStyles.inputField} col-span-2`}>
                    <CustomInputLabel>Person Id</CustomInputLabel>
                    <CustomSelect
                        autoFocus
                        required
                        id="Id"
                        name="teacherID"
                        type="text"
                        fullWidth
                    >
                        <MenuItem value={10}>1111</MenuItem>
                        <MenuItem value={20}>2222</MenuItem>
                        <MenuItem value={30}>3333</MenuItem>
                    </CustomSelect>
                    </div>
                </DialogContent>
            <DialogActions>
                <Button onClick={()=>setIsModalOpen(false)}>Cancel</Button>
                <Button type="submit">Save</Button>
            </DialogActions>
        </>
        :isModalOpen === 'previous_class_data' ? 
        <>
        <DialogTitle>Previous class data</DialogTitle>
        </> : <></>}
    </Dialog>
  )
}
