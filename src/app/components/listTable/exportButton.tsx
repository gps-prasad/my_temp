import * as React from 'react';
import Tooltip from '@mui/material/Tooltip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import Button from '@mui/material/Button';
import { useGridApiContext } from '@mui/x-data-grid';

export function ExportMenu() {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const apiRef = useGridApiContext();

  const handleDownload = () => {
    apiRef.current?.exportDataAsCsv();
    setOpen(true);
  };

  const handlePrint = () => {
    apiRef.current?.exportDataAsPrint();
    setOpen(true);
  };

  return (
    <React.Fragment>
      <Tooltip title="Export">
        <Button
          startIcon={<FileDownloadIcon />}
          size='small'
          ref={triggerRef}
          id="export-menu-trigger"
          aria-controls="export-menu"
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
          onClick={() => setOpen(true)}
          variant='outlined'
        >
          Export
        </Button>
      </Tooltip>
      <Menu
        id="export-menu"
        anchorEl={triggerRef.current}
        open={open}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          list: {
            'aria-labelledby': 'export-menu-trigger',
          },
        }}
      >
        <MenuItem onClick={handleDownload}>Download as CSV</MenuItem>
        <MenuItem onClick={handlePrint}>Print</MenuItem>
      </Menu>
    </React.Fragment>
  );
}