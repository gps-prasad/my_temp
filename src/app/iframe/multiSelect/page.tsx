'use client'
import { Button } from '@mui/material';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import ModalPopupFooter from '../_components/modalPopupFooter';
import useHttpClient from '@/app/hooks/httpClient';
import MultiSelectTable from '@/app/components/ui/multiSelectTable';
import { GridRowSelectionModel } from '@mui/x-data-grid';
import IframeConnector from '@/app/lib/iframeConnector';

const tableConfig = {
  "tableName": "teachers",
  "tableId": "teachers_table",
  "permissions": "admin",
  "columns": [
    { field: 'id', headerName: 'ID', fieldType: 'number', width: 100 },
    { field: 'name', headerName: 'Name', fieldType: 'string', width: 200 },
    { field: 'subject', headerName: 'Subject', fieldType: 'string', width: 200 },
    { field: 'experience', headerName: 'Experience (years)', fieldType: 'number', width: 200 },
  ]
}

const tableData = [
  { id: 1, name: 'Alice Johnson', subject: 'Math', experience: 10 },
  { id: 2, name: 'Bob Lee', subject: 'English', experience: 8 },
  { id: 3, name: 'Charlie Brown', subject: 'History', experience: 15 },
  { id: 4, name: 'David Wright', subject: 'Science', experience: 5 },
  { id: 5, name: 'Emily Green', subject: 'Art', experience: 12 },
];

export default function IframePage() {
  const [isIframe, setIsIframe] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRows, setSelectedRows] = useState<GridRowSelectionModel>([]);
  const {post} = useHttpClient()
  const methods = useForm({});

  const onSubmit = async() => {
    await post(selectedRows).then(() => IframeConnector.showSuccess("Success")).catch((err) => IframeConnector.showError("Error"))
    IframeConnector.closeIframeModal()
    setIsLoading(false);
  }


  useEffect(() => {
    const inIframe = window.self !== window.top;
    setIsIframe(inIframe);

    if (!inIframe) {
      setIsIframe(false);
    }
    setIsLoading(false);
  }, []);

  if (isLoading) return <p className='flex-1 flex justify-center items-center h-[100%]'>Loading...</p>;

  if (!isIframe) return <p>not an iframe</p>;

  return (
    <div className='flex flex-col h-[100%]'>
    <FormProvider {...methods}>
      <form className='flex-1 overflow-y-auto' onSubmit={methods.handleSubmit(onSubmit)}>  
        <MultiSelectTable tableConfig={tableConfig} tableData={tableData} selectedRows={selectedRows} setSelectedRows={setSelectedRows}/>
      </form>
      <ModalPopupFooter>
        <Button size='small' onClick={() => IframeConnector.closeIframeModal()} type="submit" variant="outlined">Cancel</Button>
        <Button size='small' disabled={selectedRows.length===0} onClick={onSubmit} type="submit" variant="contained">Add</Button>
      </ModalPopupFooter>
    </FormProvider>
    </div>
  );
}
