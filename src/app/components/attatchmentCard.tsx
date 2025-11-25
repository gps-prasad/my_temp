// import React, { useState, MouseEvent } from "react";
// import {
//   Card,
//   Checkbox,
//   IconButton,
//   Menu,
//   MenuItem,
//   Typography,
//   Avatar,
//   Box,
// } from "@mui/material";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import DownloadIcon from "@mui/icons-material/Download";
// import DeleteIcon from "@mui/icons-material/Delete";
// import EditIcon from "@mui/icons-material/Edit";

// interface AttachmentCardProps {
//   fileName: string;
//   fileSize: string;
//   thumbnailUrl: string;
//   onDownload?: () => void;
//   onDelete?: () => void;
//   onRename?: () => void;
// }

// const AttachmentCard: React.FC<AttachmentCardProps> = ({
//   fileName,
//   fileSize,
//   thumbnailUrl,
//   onDownload,
//   onDelete,
//   onRename,
// }) => {
//   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

//   const handleMenuOpen = (event: MouseEvent<HTMLElement>) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//   };

//   return (
//     <Card
//       variant="outlined"
//       sx={{
//         margin:0,
//         display: "flex",
//         alignItems: "center",
//         width: '100%',
//         maxWidth:'100%',
//         padding: 1,
//         position: "relative",
//         boxShadow: "0 0.125rem 0.25rem 0 RGB(56, 56, 56, 0.25)",
//         '&:hover': {
//             boxShadow: '0 0.25rem 0.5rem rgba(56, 56, 56, 0.3)',
//             cursor: 'pointer',
//           },
//       }}
//     >
//       <Checkbox />
//       <Avatar
//         variant="square"
//         src={thumbnailUrl}
//         alt="File Thumbnail"
//         sx={{ width: 40, height: 40, marginRight: 1 }}
//       />
//       <Box sx={{ flexGrow: 1, overflow: "hidden" }}>
//         <Typography variant="body2" noWrap>
//           {fileName}
//         </Typography>
//         <Typography variant="caption" color="text.secondary">
//           {fileSize}
//         </Typography>
//       </Box>
//       <IconButton onClick={handleMenuOpen}>
//         <MoreVertIcon />
//       </IconButton>

//       <Menu
//         anchorEl={anchorEl}
//         open={Boolean(anchorEl)}
//         onClose={handleMenuClose}
//         anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
//         transformOrigin={{ vertical: "top", horizontal: "right" }}
//       >
//         <MenuItem
//           onClick={() => {
//             handleMenuClose();
//             onDownload?.();
//           }}
//         >
//           <DownloadIcon fontSize="small" sx={{ mr: 1 }} />
//           Download
//         </MenuItem>
//         <MenuItem
//           onClick={() => {
//             handleMenuClose();
//             onDelete?.();
//           }}
//         >
//           <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
//           Delete
//         </MenuItem>
//         <MenuItem
//           onClick={() => {
//             handleMenuClose();
//             onRename?.();
//           }}
//         >
//           <EditIcon fontSize="small" sx={{ mr: 1 }} />
//           Rename
//         </MenuItem>
//       </Menu>
//     </Card>
//   );
// };

// export default AttachmentCard;


import React, { useState, MouseEvent } from "react";
import {
  Card,
  Checkbox,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Avatar,
  Box,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import styles from './component11.module.css'; // Import the CSS Module

interface AttachmentCardProps {
  fileName: string;
  fileSize: string;
  thumbnailUrl: string;
  onDownload?: () => void;
  onDelete?: () => void;
  onRename?: () => void;
}

const AttachmentCard: React.FC<AttachmentCardProps> = ({
  fileName,
  fileSize,
  thumbnailUrl,
  onDownload,
  onDelete,
  onRename,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card
      variant="outlined"
      className={styles.cardContainer} // Apply the main card class
    >
      <Checkbox className={styles.cardCheckbox} />
      <Avatar
        variant="square"
        src={thumbnailUrl}
        alt="File Thumbnail"
        className={styles.cardAvatar} // Apply avatar class
      />
      <Box className={styles.cardFileInfo}> {/* Apply file info box class */}
        <Typography variant="body2" noWrap className={styles.cardFileName}>
          {fileName}
        </Typography>
        <Typography variant="caption" color="text.secondary" className={styles.cardFileSize}>
          {fileSize}
        </Typography>
      </Box>
      <IconButton onClick={handleMenuOpen} className={styles.cardMenuButton}>
        <MoreVertIcon />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem
          onClick={() => {
            handleMenuClose();
            onDownload?.();
          }}
          className={styles.cardMenuItem}
        >
          <DownloadIcon fontSize="small" sx={{ mr: 1 }} />
          Download
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleMenuClose();
            onDelete?.();
          }}
          className={styles.cardMenuItem}
        >
          <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
          Delete
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleMenuClose();
            onRename?.();
          }}
          className={styles.cardMenuItem}
        >
          <EditIcon fontSize="small" sx={{ mr: 1 }} />
          Rename
        </MenuItem>
      </Menu>
    </Card>
  );
};

export default AttachmentCard;