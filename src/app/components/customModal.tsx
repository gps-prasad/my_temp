// components/CustomModal.tsx
import React from 'react';
import { Modal, Box, Button, IconButton, ModalProps } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import styles from './component11.module.css'; // Import the CSS Module

interface CustomModalProps extends Omit<ModalProps, 'children'> {
  open: boolean;
  onSave: () => void;
  onClose: () => void;
  width?: string | number;
  height?: string | number;
  maxHeight?: string | number;
  children: React.ReactNode;
}

const CustomModal: React.FC<CustomModalProps> = ({
  open,
  onSave,
  onClose,
  width = 400,
  height = 'auto',
  maxHeight = '80%',
  children,
  ...modalProps
}) => {
  // Set CSS variables dynamically for width, height, and maxHeight
  // This is how you'd move the 'sx' prop's dynamic sizing into CSS variables
  const modalStyle = {
    '--modal-width': typeof width === 'number' ? `${width}px` : width,
    '--modal-height': typeof height === 'number' ? `${height}px` : height,
    '--modal-max-height': typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight,
  } as React.CSSProperties; // Type assertion for custom CSS properties

  return (
    <Modal
      // sx={{ ...modalProps.sx }} // Removed: All 'sx' prop styles are now in CSS module or handled differently
      open={open}
      className={`${styles.modalRoot} ${styles.modalScrollbarHide}`} // Apply root and scrollbar hide classes
      onClose={onClose}
      aria-labelledby="custom-modal"
      aria-describedby="custom-modal-description"
      {...modalProps} // Pass through other modal props like `disableEscapeKeyDown`
    >
      <Box
        className={`${styles.modalContentBox} ${styles['watch-modal-width']} ${styles['watch-modal-height']} ${styles['watch-modal-max-height']}`}
        style={modalStyle} // Apply dynamic width/height/maxHeight via inline style using CSS variables
      >
        <div className={styles.modalHeader}> {/* Apply header class */}
          <h2 className={styles.modalTitle}>Entity</h2>
          <IconButton onClick={onClose}>
            <CloseIcon className={styles.modalCloseIcon} /> {/* Apply close icon class */}
          </IconButton>
        </div>
        <span className={styles.modalBody}>{children}</span> {/* Apply body class */}
        <div className={styles.modalFooter}> {/* Apply footer class */}
          <Button variant="outlined" size="small" onClick={onClose}>Cancel</Button>
          <Button variant="contained" size="small" onClick={onSave}>Save</Button>
        </div>
      </Box>
    </Modal>
  );
};

export default CustomModal;
