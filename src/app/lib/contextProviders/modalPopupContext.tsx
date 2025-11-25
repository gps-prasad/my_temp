'use client';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';

export interface ModalPopupContextType {
  open: boolean;
  title: string;
  content: ReactNode;
  actions: ReactNode;
  openModal: (title: string, content: ReactNode, actions?: ReactNode) => void;
  closeModal: () => void;
}

const ModalPopupContext = createContext<ModalPopupContextType>({
  open: false,
  title: '',
  content: null,
  actions: null,
  openModal: () => {},
  closeModal: () => {},
});

export const ModalPopupProvider = ({ children }: { children: React.ReactNode }) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState<ReactNode>(null);
  const [actions, setActions] = useState<ReactNode>(null);

  const openModal = (title: string, content: ReactNode, actions?: ReactNode) => {
    setTitle(title);
    setContent(content);
    setActions(actions || <Button onClick={closeModal}>Close</Button>);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setTitle('');
    setContent(null);
    setActions(null);
  };

  return (
    <ModalPopupContext.Provider value={{ open, title, content, actions, openModal, closeModal }}>
      {children}
      <Dialog sx={{ "& .MuiPaper-root": { height: '100%' } }}  open={open} onClose={closeModal} maxWidth="lg" fullWidth>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <iframe id="connectModalIframe" src={'http://localhost:3000/timeTable'} width="100%" height="100%" />
        </DialogContent>
        <DialogActions>{actions}</DialogActions>
      </Dialog>
    </ModalPopupContext.Provider>
  );
};

export const useModalPopup = () => {
  const context = useContext(ModalPopupContext);
  if (context === undefined) {
    throw new Error('useModalPopup must be used within a ModalPopupProvider');
  }
  return context;
};