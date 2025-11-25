import { Button, IconButton, Stack, useTheme } from "@mui/material";
import { useRecordContext } from "../_context";
import { useState, useRef, useEffect } from "react";
import styles from "./rightSidebar.module.css";
import AttachmentCard from "@/app/components/attatchmentCard";
import EmailForm from "@/app/components/mail";
import AddIcon from '@mui/icons-material/Add';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import MailOutlineIcon from '@mui/icons-material/MailOutline';


export default function AppRightSidebar() {
  const theme = useTheme();
  const {filesDataRef} = useRecordContext()
  const [active,setActive] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [panelWidth, setPanelWidth] = useState(300);
  const isResizing = useRef(false);

  useEffect(()=>{
    if (!filesDataRef.current){
      filesDataRef.current = new FormData();
    }
  },[])

  const handleMouseDown = (e: React.MouseEvent) => {
    isResizing.current = true;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing.current) return;
    const newWidth = window.innerWidth - e.clientX;
    console.log(newWidth)
    setPanelWidth(Math.max(250, Math.min(newWidth, 900)));
  };

  const handleMouseUp = () => {
    isResizing.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!filesDataRef.current){
      filesDataRef.current = new FormData();
    }
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const newFiles = Array.from(files);
    console.log(files.length)
    newFiles.forEach((file) => {
      filesDataRef.current?.append('files', file);
    });
    setUploadedFiles((prevFiles) => [...prevFiles, ...newFiles]);
    for (const [key, value] of filesDataRef.current.entries()) {
      console.log(key, value);
    }
    console.log(uploadedFiles)

  };

  const deleteAttachment = async (file: File) => {
    try {
      const newFileList = uploadedFiles.filter(f => f.name !== file.name);
      const newFormData = new FormData();
      newFileList.forEach(file => {
        newFormData.append('files', file);
      });

      setUploadedFiles(newFileList);
      filesDataRef.current = newFormData
    } catch (error) {
      console.error('Delete error:', error);
    }
  };
  return (
    <div
      className={`
        ${styles.container}
        ${active ? styles.expanded : ''}
        ${styles.scrollbarHide}
      `}
      style={{ width: active ? panelWidth : undefined }}
    >
      <div onMouseDown={handleMouseDown} className={styles.resizer} />

      <div
        className={`
          ${styles.contentArea}
          ${styles.scrollbarHide}
        `}
        style={{ borderColor: theme.palette.borderColor }}
      >
        {/* Attachments Pane */}
        <div
          className={`
            ${styles.attachmentsContainer}
            ${active === 'attachements' ? styles.show : styles.hide}
            ${styles.scrollbarHide}
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className={styles.hiddenInput}
            onChange={handleFileChange}
          />

          <h1 className={styles.heading}>
            Attachments
            {uploadedFiles.length !== 0 && (
              <IconButton onClick={handleButtonClick} size="small">
                <AddIcon className={styles.icon} />
              </IconButton>
            )}
          </h1>

          {uploadedFiles.length === 0 ? (
            <Stack
              className={styles.emptyState}
              spacing={2}
              alignItems="center"
              justifyContent="center"
              direction="column"
            >
              <p>No attachments found</p>
              <Button
                size="small"
                variant="contained"
                startIcon={<AddIcon className={styles.icon} />}
                onClick={handleButtonClick}
              >
                Select a file
              </Button>
            </Stack>
          ) : (
            <div
              className={styles.fullWidthStack}
            >
              {uploadedFiles.map((file, idx) => (
                <AttachmentCard
                  key={idx}
                  fileName={file.name}
                  fileSize="10"
                  thumbnailUrl="/blank"
                  onDelete={() => deleteAttachment(file)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Email Pane */}
        {active === 'mail' && (
          <div className={`${styles.mailContainer} ${styles.scrollbarHide}`}>
            <EmailForm />
          </div>
        )}

        {/* Toggle Buttons */}
        <div className={styles.toggleSection}>
          <div
            className={`
              ${styles.toggleButton}
              ${active === 'attachements'
                ? styles.activeBorder
                : styles.inactiveBorder}
            `}
            onClick={() =>
              setActive(active === 'attachements' ? '' : 'attachements')
            }
          >
            <div
              className={`
                ${styles.toggleIconWrapper}
                ${active === 'attachements'
                  ? styles.activeIcon
                  : styles.inactiveIcon}
              `}
            >
              <AttachFileIcon className={styles.icon} />
            </div>
          </div>

          <div
            className={`
              ${styles.toggleButton}
              ${active === 'mail'
                ? styles.activeBorder
                : styles.inactiveBorder}
            `}
            onClick={() => setActive(active === 'mail' ? '' : 'mail')}
          >
            <div
              className={`
                ${styles.toggleIconWrapper}
                ${active === 'mail'
                  ? styles.activeIcon
                  : styles.inactiveIcon}
              `}
            >
              <MailOutlineIcon className={styles.icon} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}