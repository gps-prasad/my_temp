'use client'
import { Alert, AlertColor, Snackbar, SnackbarOrigin } from '@mui/material';
import React, { createContext, useContext, useState } from 'react';

export interface ToastContextType {
  showInfo: (msg:string,anchorOrigin?:SnackbarOrigin) => void;
  showSuccess: (msg:string,anchorOrigin?:SnackbarOrigin) => void;
  showWarning: (msg:string,anchorOrigin?:SnackbarOrigin) => void;
  showError: (msg:string,anchorOrigin?:SnackbarOrigin) => void;
  closeToast: () => void;
  open: boolean;
}

const ToastContext = createContext<ToastContextType>({
  showInfo: () => {},
  showSuccess: () => {},
  showWarning: () => {},
  showError: () => {},
  closeToast: () => {},
  open: false,
});

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState<AlertColor>("info");
  const [anchorOrigin, setAnchorOrigin] = useState<SnackbarOrigin>({
    vertical: 'top',
    horizontal: 'right',
  });

  const showInfo = (msg: string,anchorOrigin?:SnackbarOrigin) => {
    if (anchorOrigin) setAnchorOrigin(anchorOrigin)
    setMessage(msg);
    setSeverity("info");
    setOpen(true);
  };

  const showSuccess = (msg: string,anchorOrigin?:SnackbarOrigin) => {
    if (anchorOrigin) setAnchorOrigin(anchorOrigin)
    setMessage(msg);
    setSeverity("success");
    setOpen(true);
  };

  const showWarning = (msg: string,anchorOrigin?:SnackbarOrigin) => {
    if (anchorOrigin) setAnchorOrigin(anchorOrigin)
    setMessage(msg);
    setSeverity("warning");
    setOpen(true);
  };

  const showError = (msg: string,anchorOrigin?:SnackbarOrigin) => {
    if (anchorOrigin) setAnchorOrigin(anchorOrigin)
    setMessage(msg);
    setSeverity("error");
    setOpen(true);
  };




  const closeToast = () => {
    setOpen(false);
  };

  return (
    <ToastContext.Provider value={{showInfo,showWarning,showSuccess,showError, closeToast, open}}>
      {children}
        <Snackbar
        open={open}
        autoHideDuration={30000}
        onClose={closeToast}
        anchorOrigin={anchorOrigin}
        sx={{ 
          zIndex: 1300,
          '&.MuiSnackbar-anchorOriginTopRight, &.MuiSnackbar-anchorOriginTopCenter, &.MuiSnackbar-anchorOriginTopLeft': {
            top:'60px'
          }
         }}
      >
        <Alert key={'alert'} onClose={closeToast} severity={severity} sx={{ width: "100%" }}>
          {message}
        </Alert>
      </Snackbar>
    </ToastContext.Provider>
  );
};


export function useToastContext() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastContext must be used inside <ToastProvider>');
  }
  return context;
}
