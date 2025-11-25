'use client'
import { Button, Stack, Typography, useTheme } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import React from 'react'

export default function Sections({sections,setSections,setActiveSectionIndex,activeSectionIndex}:{sections:any,setSections:any,setActiveSectionIndex:any,activeSectionIndex:number}) {
    const theme = useTheme();

    const addNewSection = () => {
        const newSection = {
            sectionName : "Section - " + (sections.length + 1),
            type : "",
            marks : "",
            numberOfQuestions:1,
            marksPerQuestion:1,
            questions : [],
            status : "Editing"
          }
        setSections([...sections,newSection])
    }
  return (
    <div className="w-[100%] h-[100%] rounded-none overflow-y-auto scrollbar-hide">
        <Stack className='px-[24px] w-[100%] pt-2 pb-1 border-b-2 sticky top-0' direction={"row"} sx={{justifyContent: "space-between",alignItems: "start",backgroundColor:'background.default',borderColor:theme.palette.borderColor}}>
            <Typography variant="subtitle1">Questions</Typography>
            <Button variant='outlined' size='small' className='self-center connect-btn-sm' onClick={addNewSection}>Add section</Button>
        </Stack>
        <Stack direction={"column"} className='space-y-6 w-[100%] p-2 px-[24px] pt-6' sx={{justifyContent: "space-between",alignItems: "start"}}>
            {sections.map((section:any,index:number)=>{
                return (
                    <SectionNavButtons key={index} index={index} activeSectionIndex={activeSectionIndex} setActiveSectionIndex={setActiveSectionIndex} section={section}/>
                )
            })}
        </Stack>
    </div>
  )
}


const SectionNavButtons = ({section,index,activeSectionIndex,setActiveSectionIndex}:{section:any,index:any,activeSectionIndex:any,setActiveSectionIndex:any}) => {
    const theme = useTheme();
    const style = {
        borderColor : activeSectionIndex === index? theme.palette.primary.main : theme.palette.borderColor
    }
    return (
        <div className='w-[100%]'>
            <div onClick={()=>{setActiveSectionIndex(index)}} style={style} className={`w-[100%] h-20 rounded p-2 cursor-pointer ${activeSectionIndex === index?"border-2":"shadow-lg border" }`}>
            <Stack direction={"column"} sx={{justifyContent: "space-between",alignItems: "start",width:'100%',height:'100%'}}>
                <Stack direction={"row"} sx={{justifyContent:"space-between",width:'100%'}}>
                    <Typography className='questionary-section-title'>{section.sectionName}</Typography>
                    <div className={`p-[1px] flex justify-center self-center items-center space-x-0.5 rounded-[1px] ${section.status === 'Saved'?'bg-[#b7c9be]':'bg-orange-200'}`}>
                    <CheckCircleIcon style={{fontSize:11}}/>
                    <Typography variant='caption' style={{fontSize:10,lineHeight:1.1}}>{section.status}</Typography>
                    </div>
                </Stack>
                <Stack direction={"row"} sx={{justifyContent:"space-between",alignItems:'center',width:'100%'}}>
                    <Typography className='MuiInputLabel-root' >Type: {section.type}</Typography>
                    <Typography className='MuiInputLabel-root' alignSelf={'end'}>Marks: {section.marksPerQuestion * section.numberOfQuestions}</Typography>
                </Stack>                
            </Stack>
            </div>
        </div>
    )
}
