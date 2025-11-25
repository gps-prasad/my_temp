// components/EventDetailsCard.tsx
import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import SegmentIcon from '@mui/icons-material/Segment';
import styles from "./eventDetailsCard.module.css";

interface EventDetailsProps {
  event: {
    title: string;
    date: string;
    time: string;
    recurrence: string;
    body: string;
  };
}

const EventDetailsCard: React.FC<EventDetailsProps> = ({ event }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {e.stopPropagation();setAnchorEl(e.currentTarget);}
  const handleClose = () => setAnchorEl(null);

  return (
    <Card className={styles.card}>
      <CardContent>
        {/* Arrow‑up icon (acts like a close) */}
        <IconButton
          size="small"
          className={styles.closeBtn}
          onClick={() => console.log("Arrow‑up clicked")}
        >
          <ArrowOutwardIcon fontSize="small" style={{fontSize:'14px'}}/>
        </IconButton>

        {/* Title */}
        <Typography variant="subtitle1" className={styles.title}>
          {event.title}
        </Typography>

        {/* Date & Time */}
        <div className={styles.datetime}>
          <AccessTimeIcon fontSize="small" />
          <span>
            {event.date}
            <br />
            {event.time}
            <br />
            {/* Recurrence */}
            <Typography variant="body2" className={styles.recurrence}>
              {event.recurrence}
            </Typography>
          </span>

        </div>
        <hr />

        <div className={styles.bodyContainer}>
          <SegmentIcon fontSize="small" />
          <span>
            {/* Body */}
            <div className={styles.body}>{event.body}</div>
          </span>

        </div>

        {/* Action buttons */}
        <div className={styles.buttons}>
          <Button variant="outlined" size="small" className={`connect-btn-sm ${styles.cancelBtn}`} onClick={handleMenuClick}>
            Cancel
          </Button>

          <Button variant="contained" size="small" className={`connect-btn-sm ${styles.editBtn}`}>
            Edit
          </Button>

          <Menu anchorEl={anchorEl} open={open} onClose={handleClose} slotProps={{
          root: { // Targets the MuiModal-root
            sx: {
              zIndex: 1500, // Default z-index for Modal is 1300
            },
          },
          paper: { // Targets the MuiPaper-root (the menu content itself)
            sx: {
              zIndex: 1501, // Ensure the paper is above the modal backdrop
            },
          },
        }}>
            <MenuItem onClick={handleClose}>
              This and all following events
            </MenuItem>
          </Menu>
        </div>
      </CardContent>
    </Card>
  );
};

export default EventDetailsCard;