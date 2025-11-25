import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Stack, stepIconClasses, StepIconProps, styled, useTheme } from '@mui/material';
import CreateIcon from '@mui/icons-material/Create';
import LockIcon from '@mui/icons-material/Lock';
import DoneIcon from '@mui/icons-material/Done';
import { StepData } from '@/app/types/playbook';
import styles from './combinedplaybook.module.css';

const ColorlibStepIconRoot = styled('div')<{
  ownerState: { completed?: boolean; active?: boolean };
}>(({ theme }) => ({
  backgroundColor: '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 24,
  height: 24,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  ...theme.applyStyles('dark', {
    backgroundColor: theme.palette.grey[700],
  }),
  variants: [
    {
      props: ({ ownerState }) => ownerState.active,
      style: {
        backgroundColor:theme.palette.primary.main,
      },
    },
    {
      props: ({ ownerState }) => ownerState.completed,
      style: {
        backgroundColor:theme.palette.primary.main,
      },
    },
  ],
}));

function ColorlibStepIcon(props: StepIconProps) {
  const { active, completed, className } = props;

//   const icons: { [index: string]: React.ReactElement<unknown> } = {
//     1: <CreateIcon fontSize='small' sx={{padding:0.3}}/>,
//     2: <LockIcon fontSize='small' sx={{padding:0.3}}/>,
//     3: <DoneIcon fontSize='small' sx={{padding:0.3}}/>,
//   };

//   return (
//     <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
//         {active?<CreateIcon fontSize='small' sx={{padding:0.3}}/>
//         :completed?<DoneIcon fontSize='small' sx={{padding:0.3}}/>
//         :<LockIcon fontSize='small' sx={{padding:0.3}}/>}
//       {/* {icons[String(props.icon)]} */}
//     </ColorlibStepIconRoot>
//   );
// }

const icons: { [index: string]: React.ReactElement<unknown> } = {
  1: <CreateIcon fontSize="small" className={styles.verticalicon} />,
  2: <LockIcon fontSize="small" className={styles.verticalicon} />,
  3: <DoneIcon fontSize="small" className={styles.verticalicon} />,
};

return (
  <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
    {active ? (
      <CreateIcon className={styles.verticalicon} />
    ) : completed ? (
      <DoneIcon className={styles.verticalicon} />
    ) : (
      <LockIcon className={styles.verticalicon} />
    )}
    {/* {icons[String(props.icon)]} */}
  </ColorlibStepIconRoot>
);
}

export default function VerticalLinearStepper({activeStep,maxCompletedStep,setActiveStep,steps,setSteps}:{activeStep:number,maxCompletedStep:number,setActiveStep:React.Dispatch<React.SetStateAction<number>>,steps:StepData[],setSteps:React.Dispatch<React.SetStateAction<StepData[]>>}) {
    const theme = useTheme()

  const handleChangeStep = (index:number) => {
    steps[index].status = 'Inprogress'
    
    setActiveStep(index);
  };

  return (
    //     <div className="w-[100%] h-[100%] rounded-none overflow-y-auto scrollbar-hide border-r" style={{borderColor:theme.palette.borderColor}}>
    //     <Stack className='px-3 w-[100%] pt-2 pb-1 border-b-2 sticky top-0' direction={"row"} sx={{justifyContent: "space-between",alignItems: "start",backgroundColor:'background.default',borderColor:theme.palette.borderColor}}>
    //         <Typography variant="subtitle1">Student Details</Typography>
    //     </Stack>
    //     <Box sx={{ maxWidth: 400 }} paddingTop={2}>
    //     <Stepper sx={{'& .MuiStepConnector-vertical':{paddingLeft:'12px'}}} activeStep={maxCompletedStep} orientation="vertical">
    //         {steps.map((step, index) => (
    //         <Step key={step.label} className={`${activeStep === index?"bg-violet-100":""}`}>
    //           <Button style={{display:'flex',justifyContent:'start',justifyItems:'center',padding:'0px 12px'}} fullWidth onClick={()=>handleChangeStep(index)} disabled={steps[index].status === 'Pending'}>
    //             <StepLabel
    //             slots={{stepIcon:ColorlibStepIcon}}
    //             optional={
    //                 step.status === 'Completed' ? (
    //                 <Typography variant="caption">Completed</Typography>) 
    //                 : step.status === 'Pending' ? 
    //                   (<Typography variant="caption">Pending</Typography> )
    //                 : (<Typography variant="caption">{index+1}/{steps.length}</Typography> )
    //             }
    //             >
    //             {step.label}
    //             </StepLabel>
    //             </Button>
    //         </Step>
    //         ))}
    //     </Stepper>
    // </Box>
    // </div>

<div className={`${styles.verticalContainer} ${styles.scrollbarHide}`}>
  <Stack className={styles.verticalHeader} direction="row">
    <Typography variant="subtitle1">Student Details</Typography>
  </Stack>

  <Box className={styles.verticalStepperBox}>
    <Stepper
      className={styles.verticalConnectorPadding}
      activeStep={maxCompletedStep}
      orientation="vertical"
      sx={{'& .MuiStepConnector-root':{marginLeft:'24px'}}}
    >
      {steps.map((step, index) => (
        <Step
          key={step.label}
          className={activeStep === index ? styles.verticalStepActive : ''}
        >
          <Button
            className={styles.verticalStepButton}
            onClick={() => handleChangeStep(index)}
            fullWidth
            disabled={steps[index].status === 'Pending'}
          >
            <StepLabel
              slots={{ stepIcon: ColorlibStepIcon }}
              optional={
                step.status === 'Completed' ? (
                  <Typography variant="caption">Completed</Typography>
                ) : step.status === 'Pending' ? (
                  <Typography variant="caption">Pending</Typography>
                ) : (
                  <Typography variant="caption">{index + 1}/{steps.length}</Typography>
                )
              }
            >
              {step.label}
            </StepLabel>
          </Button>
        </Step>
      ))}
    </Stepper>
  </Box>
</div>

  );
}
