"use client";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import AddIcon from '@mui/icons-material/Add';
import React, { useRef, useState } from 'react';
import { Button, IconButton, Menu, MenuItem, Stack, Typography, useTheme } from "@mui/material";
import CustomTabsComponent from "@/app/components/customTabsComponent";
import FileUploadIcon from '@mui/icons-material/FileUpload';
import CustomBreadcrumbs from '@/app/components/breadcrumbs';
import VerticalLinearStepper from './verticleStepper';
import { CommunicationDetailsForm, ParentDetailsForm, PrimaryDetailsForm, TransportDetailsForm } from './forms';
import AttachmentCard from '@/app/components/attatchmentCard';
import { StepData } from '@/app/types/playbook';
import CreateIcon from '@mui/icons-material/Create';
import DoneIcon from '@mui/icons-material/Done';
import styles from './combinedplaybook.module.css';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import headerStyles from '@/app/styles/recordHeader.module.css';
import rightSidebarStyles from '../../List/[recordId]/_components/rightSidebar.module.css';

const customTabs = [
  {
    name: "playbook",
    label: "PlayBook",
    component: <PlayBook />,
  },
  {
    name: "attendance",
    label: "Attendance",
    component: <div>Attendance Content</div>,
  },
  {
    name: "settings",
    label: "Settings",
    component: <div>Settings Content</div>,
  },
];

function PlayBookPage() {
  return (
    // <div className="min-h-[100%] flex flex-col">
    //   <CustomBreadcrumbs classNames="shadow sticky" />
    //   <Content />
    //   <div className="flex-1 flex flex-col overflow-y-scroll scrollbar-hide">
    //     <CustomTabsComponent customTabs={customTabs} />
    //   </div>
    // </div>

    <div className={styles.plyPageWrapper}>
  <CustomBreadcrumbs classNames={styles.plyBreadcrumbSticky} />
  <Content />
  <div className={`${styles.plyContentScrollable} ${styles.scrollbarHide}`}>
    <CustomTabsComponent customTabs={customTabs} />
  </div>
</div>
  );
}

const Content = () => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <div className={headerStyles.header} style={{ borderColor: theme.palette.borderColor }}>
      <div className={headerStyles.inner}>
        <div>
          <div className={headerStyles.topRow}>
            <h2 className={headerStyles.title}>Student details</h2>
            <div className={headerStyles.actions}>
              <Button size="small" variant="contained">Save</Button>
              <IconButton
                id="demo-positioned-button"
                aria-controls={open ? 'demo-positioned-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
                className={headerStyles.moreButton}
              >
                <MoreHorizIcon />
              </IconButton>
  
              <Menu
                id="demo-positioned-menu"
                aria-labelledby="demo-positioned-button"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              >
                <MenuItem onClick={() => {}}>
                  Delete
                </MenuItem>
              </Menu>
            </div>
          </div>
        </div>
        <div className={headerStyles.infoRow}>
          <p className={headerStyles.infoText}>Record type <span className={headerStyles.infoSpan}>AI system</span></p>
          <p className={headerStyles.infoText}>Number <span className={headerStyles.infoSpan}>AIS0001010</span></p>
          <p className={headerStyles.infoText}>
            Business owner
            <a href="#" className={headerStyles.infoSpan}> Josh Labelle</a>
          </p>
          <p className={headerStyles.infoText}>State <span className={headerStyles.infoSpan}>Review for monitor</span></p>
        </div>
      </div>
    </div>

  );
};

function AppRightSidebar() {
  const theme = useTheme();
  const [active, setActive] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const formData = new FormData();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const newFiles = Array.from(files);
    newFiles.forEach((file) => {
      formData.append('files', file);
    });
    setUploadedFiles((prevFiles) => [...prevFiles, ...newFiles]);
  };

  const deleteAttachment = async (fileId: number) => {
    setUploadedFiles((prevFiles) => prevFiles.filter((file, id) => id !== fileId));
  };

  return (
  <div
  className={`${rightSidebarStyles.container} ${active ? rightSidebarStyles.expanded : ''} ${rightSidebarStyles.scrollbarHide}`}
  >
  <div
    className={`${rightSidebarStyles.contentArea} ${rightSidebarStyles.scrollbarHide}`}
    style={{ borderColor: theme.palette.borderColor }}
  >
    {active === 'attachements' ? (
      <div className={`${rightSidebarStyles.attachmentsContainer} ${active === 'attachements' ? rightSidebarStyles.show : rightSidebarStyles.hide}`}>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className={rightSidebarStyles.hiddenInput}
          onChange={handleFileChange}
        />
        <h1 className={rightSidebarStyles.heading}>
          Attachements
          {uploadedFiles.length !== 0 && (
            <IconButton onClick={handleButtonClick} aria-label="delete" size="small">
              <AddIcon className={rightSidebarStyles.icon}/>
            </IconButton>
          )}
        </h1>
        {uploadedFiles.length === 0 ? (
          <Stack
            className={rightSidebarStyles.emptyState}
            spacing={2}
            alignItems="center"
            justifyContent="center"
            direction="column"
          >
            <p>No attachments found</p>
            <Button
              size="small"
              variant="contained"
              startIcon={<FileUploadIcon className={rightSidebarStyles.icon}/>}
              onClick={handleButtonClick}
            >
              Select a file
            </Button>
          </Stack>
        ) : (
          <Stack
            className={rightSidebarStyles.fullWidthStack}
          >
            {uploadedFiles.map((file, index) => (
              <AttachmentCard
                onDelete={() => deleteAttachment(index)}
                key={index}
                fileName={file.name}
                fileSize="10"
                thumbnailUrl="/blank"
              />
            ))}
          </Stack>
        )}
      </div>
    ) : null}

    <div className={rightSidebarStyles.toggleSection}>
      <div
        onClick={() =>
          active === 'attachements' ? setActive('') : setActive('attachements')
        }
        className={`${rightSidebarStyles.toggleButton} ${
          active === 'attachements'
            ? rightSidebarStyles.activeBorder
            : rightSidebarStyles.inactiveBorder
        }`}
      >
        <div className={`${rightSidebarStyles.toggleIconWrapper} ${active === 'attachements' ? rightSidebarStyles.activeIcon : rightSidebarStyles.inactiveIcon}`} >
          <AttachFileIcon className={rightSidebarStyles.icon}/>
        </div>
      </div>
    </div>
  </div>
</div>
  );
}

function PlayBook() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const [maxCompletedStep, setMaxCompletedStep] = React.useState(2);
  const [steps, setSteps] = React.useState<StepData[]>([
    {
      step: 0,
      label: 'Primary details',
      name: 'primaryDetails',
      status: 'Inprogress'
    },
    {
      step: 1,
      label: 'Parent details',
      name: 'parentDetails',
      status: 'Pending'
    },
    {
      step: 2,
      label: 'Communication',
      name: 'communication',
      status: 'Pending'
    },
    {
      step: 3,
      label: 'Transport',
      name: 'transport',
      status: 'Pending'
    },
  ]);

  const getForm = (name: string) => {
    switch (name) {
      case 'primaryDetails':
        return <PrimaryDetailsForm steps={steps} setSteps={setSteps} step={0} setActiveStep={setActiveStep} />;
      case 'parentDetails':
        return <ParentDetailsForm steps={steps} setSteps={setSteps} step={1} setActiveStep={setActiveStep} />;
      case 'communication':
        return <CommunicationDetailsForm steps={steps} setSteps={setSteps} step={2} setActiveStep={setActiveStep} />;
      case 'transport':
        return <TransportDetailsForm steps={steps} setSteps={setSteps} step={3} setActiveStep={setActiveStep} />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.mainGrid}>
  <VerticalLinearStepper
    maxCompletedStep={maxCompletedStep}
    activeStep={activeStep}
    setActiveStep={setActiveStep}
    steps={steps}
    setSteps={setSteps}
  />

  <div className={styles.plybookGridWrapper}>
    <div className={`${styles.plybookScrollablePanel} ${styles.scrollbarHide}`}>
      <div
        className={styles.plybookFormCard}
        style={{
          backgroundColor: theme.palette.background.paper,
          borderColor: theme.palette.borderColor
        }}
      >
        {activeStep < steps.length ? (
          <>
            <div className={styles.plybookStatusRow}>
              {steps[activeStep]?.status === 'Completed' ? (
                <>
                  <DoneIcon className={styles.plybookStatusIcon} />
                  <Typography variant="caption" marginLeft={1}>
                    Completed
                  </Typography>
                </>
              ) : (
                <>
                  <CreateIcon className={styles.plybookStatusIcon} />
                  <Typography variant="caption" marginLeft={1}>
                    In progress
                  </Typography>
                </>
              )}
            </div>
            {getForm(steps[activeStep]?.name)}
          </>
        ) : (
          <Typography>Successfully completed</Typography>
        )}
      </div>
    </div>

    <AppRightSidebar />
  </div>
</div>
  );
}

export default PlayBookPage;