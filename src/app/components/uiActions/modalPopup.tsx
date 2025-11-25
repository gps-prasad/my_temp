'use client';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import { closeModal, respondToConfirmation } from '@/app/store/reducers/uiActions';
import { RootState } from '@/app/store/store';
import { useAppDispatch, useAppSelector } from '@/app/hooks/reduxHooks';
import CloseIcon from '@mui/icons-material/Close';
import { IconButton } from '@mui/material';
import { Provider } from 'react-redux';
import { store } from '@/app/store/store';
import React from 'react';
import { useToastContext } from '@/app/lib/contextProviders/toastContext';
import IframeConnector from '@/app/lib/iframeConnector';
import styles from './modalPopup.module.css';

const UIActionsModalPopup = () => {
  const dispatch = useAppDispatch();
  const {showSuccess,showError,showWarning,showInfo} = useToastContext();
  const { open, title, content, isConfirmationModal } = useAppSelector((state: RootState) => state.uiActions);

  React.useEffect(() => {
    IframeConnector.init({
      closeModal: () => dispatch(closeModal()),
      showSuccess: (msg) => showSuccess(msg),
      showError: (msg) => showError(msg),
      showWarning: (msg) => showWarning(msg),
      showInfo: (msg) => showInfo(msg),
    });

    return () => {
      IframeConnector.destroy();
    };
  }, [dispatch,showSuccess,showError,showWarning,showInfo]);

  const handleIframeLoad = () => {
    const iframe = document.getElementById('connectModalIframe') as HTMLIFrameElement;
    if(iframe){
      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
      const style = iframeDoc?.createElement('style');
      if (style){
      style.textContent = `
        body {
          height: 100vh;
        }
      `;
      iframeDoc?.head?.appendChild(style);
    }
    }
  }
  return (
    <Dialog
      sx={{ "& .MuiPaper-root": { height: isConfirmationModal ? 'auto' : '80vh' }, "& .MuiDialogContent-root": { height: isConfirmationModal ? 'auto' : '500px',minHeight:'100px' } }}
      open={open}
      onClose={() => dispatch(closeModal())}
      maxWidth={isConfirmationModal ? 'xs' : 'md'}
      fullWidth
    >
      <DialogTitle className={styles.dialogTitle}>
        <div>{title}</div>
        <IconButton 
          size='small' 
          className={styles.closeButton}
          onClick={() => dispatch(closeModal())}
        >
          <CloseIcon fontSize='small' />
        </IconButton>
      </DialogTitle>
      <DialogContent className={styles.dialogContent}>
        {isConfirmationModal ? (
          <p>{content}</p>
        ) : (
          <Provider store={store}>
            <iframe 
              id="connectModalIframe" 
              src={content} 
              onLoad={handleIframeLoad}
              className={styles.iframeContainer}
            />
          </Provider>
        )}
      </DialogContent>
      {isConfirmationModal && (
        <DialogActions className={styles.dialogActions}>
          <Button onClick={() => dispatch(respondToConfirmation(false))}>Close</Button>
          <Button onClick={() => dispatch(respondToConfirmation(true))}>Proceed</Button>
        </DialogActions>
      )}
    </Dialog>
  );
};

export default UIActionsModalPopup;
