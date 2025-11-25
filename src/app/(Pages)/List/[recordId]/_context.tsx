'use client';

import useHttpClient from '@/app/hooks/httpClient';
import { useToastContext } from '@/app/lib/contextProviders/toastContext';
import { createContext, useContext, ReactNode, useRef, RefObject, useState } from 'react';


type RecordContextType = {
  handleSave: (data: any) => void;
  handleDelete: (id: string) => void;
  submitData: (data: any) => void;
  fetchRecordDetails: (recordId:string,sys_id:string) => void;
  recordDetails: {recordName:string};
  detailsFormRef: RefObject<HTMLFormElement | null>;
  filesDataRef: RefObject<FormData | null>;
  isStepperOpen:boolean;
  setIsStepperOpen: (value: boolean) => void;
};


const RecordContext = createContext<RecordContextType | undefined >(undefined);

export function RecordProvider({ children }: { children: ReactNode }) {
    const detailsFormRef = useRef<HTMLFormElement | null>(null);
    const filesDataRef = useRef<null | FormData>(null);
    const [recordDetails,setRecordDetails] = useState<{recordName:string}>({recordName:'TimeTable'});
    const [loading,setLoading] = useState<boolean>(false);
    const [isStepperOpen,setIsStepperOpen] = useState<boolean>(false);
    const httpClient = useHttpClient();
    const {showError, showSuccess} = useToastContext();

    const fetchRecordDetails = async (recordId:string,sys_id:string) => {
      setLoading(()=>true)
      try {
        const data = await httpClient.get({ recordId, sys_id });
        setRecordDetails({recordName:recordId});
      } catch (error) {
        console.error('Failed to fetch record details:', error);
        showError('Error in fetching record')
      }
      setLoading(()=>false)
    };

    const handleSave = () => {
        if (detailsFormRef.current) {
            detailsFormRef.current.requestSubmit()
        }
    };

    const uploadFiles = async () => {
        showSuccess('sending files to backend...')
        httpClient.upload(filesDataRef.current)
    }

    const submitData = async (data:any) => {
        showSuccess('sending data to backend...')
        console.log('sending data to backend...',data)
        const payload = {
          recordId:'ID_123',
          sysId:'111',
          data
        }
        httpClient.post(payload)
        uploadFiles()
    }

    const handleDelete = (id: string) => {
        console.log('Deleting', id);
        const payload = {
          recordId:'ID_123',
          sysId:'111',
          data:{id}
        }
        httpClient.del(payload)
        showSuccess('Table deleted successfully...')
    };

    const value = {handleSave,handleDelete,submitData,fetchRecordDetails,filesDataRef,recordDetails,detailsFormRef,isStepperOpen,setIsStepperOpen}
    return (
        <RecordContext.Provider value={value}>
        {children}
        </RecordContext.Provider>
    );
}

export function useRecordContext() {
  const context = useContext(RecordContext);
  if (!context) {
    throw new Error('useRecordContext must be used inside <RecordProvider>');
  }
  return context;
}